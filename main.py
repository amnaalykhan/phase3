"""
Hidayah AI — Backend API
FastAPI server: Quran verses (SQLite), Hadith, Sahaba stories, Duas, Gemini AI chat
"""

import logging
import re
import time
import sqlite3, random, json, os, uuid
from collections import defaultdict
from datetime import datetime, timedelta, timezone
from enum import Enum
from typing import Optional

import pyotp
from fastapi import FastAPI, Query, HTTPException, Request, Depends, status, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, Field, EmailStr
from jose import JWTError, jwt
from passlib.context import CryptContext
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from dotenv import load_dotenv

load_dotenv()

# ── Logging ───────────────────────────────────────────────────────────────────

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s",
)
logger = logging.getLogger("hidayah_api")

# ── App & rate limiter ────────────────────────────────────────────────────────

limiter = Limiter(key_func=get_remote_address, default_limits=["200/hour"])

app = FastAPI(title="Hidayah AI API", version="2.0.0")
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:8081").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)


@app.middleware("http")
async def security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Cache-Control"] = "no-store"
    response.headers["Strict-Transport-Security"] = "max-age=63072000; includeSubDomains; preload"
    return response


@app.middleware("http")
async def abuse_detection(request: Request, call_next):
    ip = request.client.host if request.client else "unknown"
    try:
        _detect_abuse(ip)
    except HTTPException as e:
        return JSONResponse(status_code=e.status_code, content={"detail": e.detail})
    return await call_next(request)


DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "hidayah.db")

# ── Auth configuration ────────────────────────────────────────────────────────

JWT_SECRET = os.getenv("JWT_SECRET", "")
JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "15"))
REFRESH_TOKEN_EXPIRE_DAYS = int(os.getenv("REFRESH_TOKEN_EXPIRE_DAYS", "7"))

if not JWT_SECRET:
    raise RuntimeError("JWT_SECRET env var must be set")

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
bearer_scheme = HTTPBearer(auto_error=False)

# ── Brute-force / lockout config ──────────────────────────────────────────────

LOGIN_MAX_ATTEMPTS  = int(os.getenv("LOGIN_MAX_ATTEMPTS", "5"))
LOGIN_LOCKOUT_SECS  = int(os.getenv("LOGIN_LOCKOUT_SECS", "900"))   # 15 min
REVOKED_TOKEN_TTL   = int(os.getenv("REVOKED_TOKEN_TTL_SECS", "86400"))  # 1 day

# email -> {"count": int, "locked_until": float}
_login_attempts: dict[str, dict] = defaultdict(lambda: {"count": 0, "locked_until": 0.0})

# jti -> expiry timestamp (for TTL-based cleanup of revoked tokens)
REVOKED_TOKENS: dict[str, float] = {}

# ip -> [timestamps] for abuse detection (sliding window)
_ip_request_log: dict[str, list] = defaultdict(list)
IP_ABUSE_WINDOW_SECS = 60
IP_ABUSE_MAX_REQUESTS = 300   # >300 req/min from one IP → suspect


def _check_lockout(email: str) -> None:
    state = _login_attempts[email]
    if state["locked_until"] > time.time():
        wait = int(state["locked_until"] - time.time())
        logger.warning("lockout | email=%s wait=%ds", email, wait)
        raise HTTPException(429, f"Account locked. Try again in {wait} seconds.")


def _record_login_failure(email: str) -> None:
    state = _login_attempts[email]
    state["count"] += 1
    if state["count"] >= LOGIN_MAX_ATTEMPTS:
        state["locked_until"] = time.time() + LOGIN_LOCKOUT_SECS
        state["count"] = 0
        logger.warning("account_locked | email=%s duration=%ds", email, LOGIN_LOCKOUT_SECS)


def _reset_login_attempts(email: str) -> None:
    _login_attempts[email] = {"count": 0, "locked_until": 0.0}


def _is_revoked(jti: str) -> bool:
    exp = REVOKED_TOKENS.get(jti)
    if exp is None:
        return False
    if time.time() > exp:
        del REVOKED_TOKENS[jti]   # lazy cleanup
        return False
    return True


def _revoke_token(jti: str, exp_timestamp: float) -> None:
    REVOKED_TOKENS[jti] = exp_timestamp


def _detect_abuse(ip: str) -> None:
    """Sliding-window IP abuse detection — blocks extreme outliers."""
    now = time.time()
    window = _ip_request_log[ip]
    window[:] = [t for t in window if now - t < IP_ABUSE_WINDOW_SECS]
    window.append(now)
    if len(window) > IP_ABUSE_MAX_REQUESTS:
        logger.critical("abuse_detected | ip=%s requests=%d window=%ds", ip, len(window), IP_ABUSE_WINDOW_SECS)
        raise HTTPException(429, "Too many requests. Your IP has been flagged.")


def _validate_password_strength(password: str) -> None:
    """Enforce enterprise password policy."""
    errors = []
    if len(password) < 8:
        errors.append("at least 8 characters")
    if not re.search(r"[A-Z]", password):
        errors.append("one uppercase letter")
    if not re.search(r"[a-z]", password):
        errors.append("one lowercase letter")
    if not re.search(r"\d", password):
        errors.append("one number")
    if not re.search(r"[!@#$%^&*(),.?\":{}|<>_\-]", password):
        errors.append("one special character")
    if errors:
        raise HTTPException(400, f"Password must contain: {', '.join(errors)}")

# ── RBAC — Roles ──────────────────────────────────────────────────────────────

class Role(str, Enum):
    GUEST = "guest"    # read-only Islamic content
    USER  = "user"     # + AI chat
    ADMIN = "admin"    # + stats, all sessions

ROLE_HIERARCHY = {Role.GUEST: 0, Role.USER: 1, Role.ADMIN: 2}

# ── In-memory user store (replace with DB in production) ─────────────────────
# user_id -> {user_id, email, hashed_password, role, created_at, is_active,
#             mfa_enabled, mfa_secret}

USERS: dict[str, dict] = {}
USERS_BY_EMAIL: dict[str, str] = {}  # email -> user_id

# ── Session store ─────────────────────────────────────────────────────────────

SESSION_TTL = 60 * 60 * 24  # 24 hours

# session_id -> {stage, history, mood, user_id, created_at, last_accessed}
SESSIONS: dict = {}


# ── Auth helpers ──────────────────────────────────────────────────────────────

def _hash_password(password: str) -> str:
    return pwd_context.hash(password)


def _verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)


def _create_token(data: dict, expires_delta: timedelta, token_type: str) -> str:
    payload = data.copy()
    payload.update({
        "exp": datetime.now(timezone.utc) + expires_delta,
        "iat": datetime.now(timezone.utc),
        "jti": str(uuid.uuid4()),
        "type": token_type,
    })
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def _create_access_token(user_id: str, role: str) -> str:
    return _create_token(
        {"sub": user_id, "role": role},
        timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
        "access",
    )


def _create_refresh_token(user_id: str) -> str:
    return _create_token(
        {"sub": user_id},
        timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS),
        "refresh",
    )


def _decode_token(token: str) -> dict:
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if _is_revoked(payload.get("jti", "")):
            raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Token has been revoked")
        return payload
    except JWTError:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid or expired token")


# ── Auth dependencies ─────────────────────────────────────────────────────────

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme)) -> dict:
    if not credentials:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Authentication required")
    payload = _decode_token(credentials.credentials)
    if payload.get("type") != "access":
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid token type")
    user_id = payload.get("sub")
    user = USERS.get(user_id)
    if not user or not user.get("is_active"):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "User not found or deactivated")
    logger.info("auth | user=%s role=%s path=request", user_id, user["role"])
    return user


def require_role(minimum_role: Role):
    """Dependency factory: rejects users below the minimum role level."""
    def _check(user: dict = Depends(get_current_user)) -> dict:
        user_level = ROLE_HIERARCHY.get(Role(user["role"]), -1)
        required_level = ROLE_HIERARCHY[minimum_role]
        if user_level < required_level:
            logger.warning("authz | user=%s role=%s denied minimum=%s", user["user_id"], user["role"], minimum_role)
            raise HTTPException(status.HTTP_403_FORBIDDEN, "Insufficient permissions")
        return user
    return _check

require_user  = require_role(Role.USER)
require_admin = require_role(Role.ADMIN)

# Optional auth: returns user dict if token present, else None (for public endpoints)
def get_optional_user(credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme)) -> Optional[dict]:
    if not credentials:
        return None
    try:
        return get_current_user(credentials)
    except HTTPException:
        return None


# ── Session helpers ───────────────────────────────────────────────────────────

def _purge_expired_sessions() -> None:
    now = time.time()
    expired = [sid for sid, s in SESSIONS.items() if now - s.get("last_accessed", 0) > SESSION_TTL]
    for sid in expired:
        del SESSIONS[sid]


_UUID_RE = re.compile(r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$")

def _validate_session_id(session_id: str) -> None:
    if not _UUID_RE.match(session_id):
        raise HTTPException(400, "Invalid session ID")


def _assert_session_owner(session_id: str, user: dict) -> dict:
    """Return session if the requesting user owns it; 404 otherwise (no information leakage)."""
    _validate_session_id(session_id)
    session = SESSIONS.get(session_id)
    if not session:
        raise HTTPException(404, "Session not found")
    if session.get("user_id") != user["user_id"] and user["role"] != Role.ADMIN:
        logger.warning("authz | IDOR attempt user=%s on session=%s", user["user_id"], session_id)
        raise HTTPException(404, "Session not found")
    return session


# ── Input sanitization ────────────────────────────────────────────────────────

def _sanitize_message(message: str) -> str:
    message = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", "", message)
    return message[:1000]


# ── Auth request/response models ──────────────────────────────────────────────

class RegisterRequest(BaseModel):
    email: str = Field(..., min_length=5, max_length=254)
    password: str = Field(..., min_length=8, max_length=128)

class LoginRequest(BaseModel):
    email: str = Field(..., min_length=5, max_length=254)
    password: str = Field(..., min_length=1, max_length=128)
    totp_code: Optional[str] = Field(None, min_length=6, max_length=6, pattern=r"^\d{6}$")

class RefreshRequest(BaseModel):
    refresh_token: str = Field(..., min_length=10)

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    role: str
    mfa_enabled: bool = False

class MFASetupResponse(BaseModel):
    secret: str
    otpauth_uri: str
    message: str

class MFAVerifyRequest(BaseModel):
    totp_code: str = Field(..., min_length=6, max_length=6, pattern=r"^\d{6}$")

MOOD_MAP = {
    "stressed":    ["Fear", "Patience", "Hope", "Comfort"],
    "confused":    ["Guidance", "Hope", "Awe", "Fear"],
    "sad":         ["Comfort", "Hope", "Patience", "Sadness"],
    "okay":        ["Gratitude", "Awe", "Joy", "Love of Allah"],
    "anxious":     ["Fear", "Comfort", "Hope", "Patience"],
    "angry":       ["Patience", "Anger at Injustice", "Determination"],
    "grateful":    ["Gratitude", "Love of Allah", "Joy", "Awe"],
    "hopeful":     ["Hope", "Determination", "Gratitude"],
    "lost":        ["Guidance", "Hope", "Comfort", "Fear"],
    "sinful":      ["Repentance", "Hope", "Comfort"],
    "lonely":      ["Comfort", "Hope", "Love of Allah", "Patience"],
    "motivated":   ["Determination", "Hope", "Awe"],
    "fearful":     ["Fear", "Hope", "Comfort", "Patience"],
    "worried":     ["Fear", "Comfort", "Hope", "Patience"],
    "depressed":   ["Comfort", "Hope", "Patience", "Guidance"],
    "heartbroken": ["Comfort", "Hope", "Patience", "Love of Allah"],
    "financial":   ["Hope", "Patience", "Guidance", "Comfort"],
    "grief":       ["Patience", "Comfort", "Hope"],
    "sick":        ["Patience", "Comfort", "Hope"],
}

# ── Curated verses per mood (hand-picked for relevance, like Hisnul Muslim) ──
# Each entry: {arabic, reference, translation, tafsir_note}

CURATED_VERSES = {
    "sad": [
        {
            "arabic": "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
            "reference": "Qur'an 13:28",
            "translation": "Verily, in the remembrance of Allah do hearts find rest.",
            "story_context": "The early Muslims in Makkah were being tortured, separated from their families, some enslaved and beaten in the burning desert sun. Their hearts were shattered from grief, fear, and loss. In that darkness, Allah revealed this — not as encouragement, but as a divine medical prescription for the broken heart.",
            "personal_bridge": "Your sadness right now is real. Allah sees every tear. And His answer to you is the same as it was to those who lost everything in Makkah: His remembrance is the cure. Not time. Not distraction. Him.",
        },
        {
            "arabic": "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
            "reference": "Qur'an 94:5-6",
            "translation": "Indeed, with hardship will be ease. Indeed, with hardship will be ease.",
            "story_context": "This was revealed to the Prophet ﷺ at a time when opposition was growing, the burden of prophethood was heavy, and enemies were mocking him daily. Allah did not say 'after the hardship.' He said 'WITH it' — ease exists alongside your difficulty, right now, even if you can't see it yet.",
            "personal_bridge": "Notice: Allah said this exact promise twice in a row. In Arabic grammar, 'the hardship' is one specific thing, but 'ease' is open-ended — multiple eases. The mathematics of Allah's mercy will always work in your favour.",
        },
        {
            "arabic": "وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ",
            "reference": "Qur'an 12:87",
            "translation": "Do not despair of relief from Allah. Indeed, no one despairs of relief from Allah except the disbelieving people.",
            "story_context": "Prophet Yaqub (AS) said these words after losing his son Yusuf, weeping until his eyes turned white — then fearing he would lose his second son Binyamin too. A father who had every human reason to lose hope. Yet he forbade despair. Decades later, Yusuf was returned to him, and his sight was restored by Allah's mercy.",
            "personal_bridge": "If Yaqub (AS) refused to despair after losing his beloved son for decades, then your situation — whatever it is — still has relief coming from Allah. Despair is not a door He has left open for you.",
        },
    ],
    "anxious": [
        {
            "arabic": "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ",
            "reference": "Qur'an 65:3",
            "translation": "And whoever relies upon Allah — then He is sufficient for him. Indeed, Allah will accomplish His purpose.",
            "story_context": "This verse came in a surah about a Muslim facing difficult life circumstances — divorce, family pressure, uncertain future. Allah's answer was not 'it will work out' — it was 'I will accomplish My purpose.' Allah has a plan already in motion. Your anxiety cannot speed it up or slow it down.",
            "personal_bridge": "The thing you are anxious about? Allah already knows the outcome. He already has a plan for you. Tawakkul is not pretending everything is fine — it is doing your part, then handing the result to the only One who controls it.",
        },
        {
            "arabic": "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
            "reference": "Qur'an 2:286",
            "translation": "Allah does not burden a soul beyond that it can bear.",
            "story_context": "This verse came after a long passage about accountability, and the companions worried they would be held responsible for thoughts they couldn't control. They were anxious about their own inadequacy. Allah's response: 'I know your limits better than you do — and I will never exceed them.'",
            "personal_bridge": "Allah looked at everything you are carrying right now — every worry, every pressure, every fear — and said: you can bear this. Not because it's easy, but because He made you exactly capable enough. You are not being crushed. You are being stretched toward something greater.",
        },
        {
            "arabic": "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
            "reference": "Qur'an 3:173",
            "translation": "Allah is sufficient for us, and He is the best Disposer of affairs.",
            "story_context": "The companions said these exact words when they received news that the enemy armies were gathering and growing — and they were vastly outnumbered. They had every reason to panic. Instead, they said this — and the Quran records that their faith increased. The army that came to crush them never reached them.",
            "personal_bridge": "Whatever is making you anxious right now, the companions faced it with armies. And their answer was seven words. Say it — 'Hasbunallahu wa ni'mal wakeel' — and mean it. Watch what Allah does.",
        },
    ],
    "stressed": [
        {
            "arabic": "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ",
            "reference": "Qur'an 65:2-3",
            "translation": "And whoever fears Allah — He will make for him a way out, and will provide for him from where he does not expect.",
            "story_context": "A companion named 'Awf ibn Malik (RA) was stressed beyond measure — his son had been taken captive and he had no means to ransom him. He came to the Prophet ﷺ barely holding himself together. The Prophet ﷺ told him: 'Have taqwa, make du'a, and be patient.' Within days, his son escaped and returned home — with camels from the enemy's own herd.",
            "personal_bridge": "The way out of what's stressing you is not something you can engineer right now. Allah will make it from a direction you haven't even considered. Your job is taqwa. His job is the way out.",
        },
        {
            "arabic": "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
            "reference": "Qur'an 2:153",
            "translation": "Indeed, Allah is with the patient ones.",
            "story_context": "This verse was revealed during a period when the Muslim community was being strangled — economic boycott, social isolation, and mounting external threats. Stress from every direction. Allah's response was not to remove the pressure. He said: 'I am with you.' His presence is the reward for patience, not the removal of the trial.",
            "personal_bridge": "You're not being asked to love the stress. You're being asked to hold it with patience — and the reward is Allah's personal company. There is no pressure worth breaking for when Allah Himself is standing with you.",
        },
    ],
    "depressed": [
        {
            "arabic": "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
            "reference": "Qur'an 93:5",
            "translation": "And your Lord is going to give you, and you will be satisfied.",
            "story_context": "Surah Ad-Duha was revealed when revelation had paused for a long time — the Prophet ﷺ felt a deep inner darkness, as though Allah had stepped away. His enemies mocked: 'His Lord has abandoned him.' In that silence, in that heaviness that felt exactly like depression, Allah spoke. He didn't explain why He was silent. He just promised what was coming.",
            "personal_bridge": "The darkness you're in right now? The Prophet ﷺ felt it too. And Allah's answer to him is Allah's answer to you: I am going to give you until you are satisfied. Hold on.",
        },
        {
            "arabic": "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ",
            "reference": "Qur'an 93:3",
            "translation": "Your Lord has not taken leave of you, nor has He detested you.",
            "story_context": "These are among the most tender words Allah ever revealed. They came for a man who felt — in the depths of his heart — that perhaps Allah had grown tired of him. That silence meant rejection. Allah broke that silence with this: 'I have not left you. I have not stopped loving you.' This surah was not written for the Prophet's enemies. It was written for wounded hearts.",
            "personal_bridge": "Depression lies to you. It says you are forgotten. Allah says: No. I have not moved. I have not detested you. I have not left. The distance you feel is not real — it is the depression speaking. Not Him.",
        },
    ],
    "lonely": [
        {
            "arabic": "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ",
            "reference": "Qur'an 57:4",
            "translation": "And He is with you wherever you are.",
            "story_context": "When the Prophet ﷺ and Abu Bakr (RA) hid in the cave of Thawr — surrounded by enemies hunting them, completely alone, with no human army to protect them — Abu Bakr whispered: 'We are only two.' The Prophet ﷺ replied: 'What do you think of two when Allah is their third?' This verse captures that same truth.",
            "personal_bridge": "You may be alone in a room, or lonely in a crowd — but you are never actually alone. Allah is with you in that exact place, at this exact moment. He is the third when there are only two.",
        },
        {
            "arabic": "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ",
            "reference": "Qur'an 2:186",
            "translation": "And when My servants ask you about Me — indeed I am near.",
            "story_context": "A companion once asked the Prophet ﷺ: 'Is our Lord near so we may speak quietly to Him, or is He far so we must call out loud?' This verse was Allah's direct answer — bypassing even the Prophet ﷺ as intermediary. Every other verse about questions says 'Tell them...' For this one, Allah answered Himself. That directness IS the closeness.",
            "personal_bridge": "You don't need to perform for Allah or make it formal. In your loneliness, right now, just speak to Him. He is near. Not figuratively. Not eventually. Right now.",
        },
    ],
    "lost": [
        {
            "arabic": "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
            "reference": "Qur'an 1:6",
            "translation": "Guide us to the straight path.",
            "story_context": "Allah built this prayer into every Muslim's day — at least 17 times in salah. Even the prophets said it. Even the companions who had direct access to revelation said it. Feeling lost is not a sign of weakness or faithlessness. It is the human condition. And Allah gave you this prayer precisely for it.",
            "personal_bridge": "The fact that you feel lost means your heart hasn't settled for the wrong path. That restlessness is a sign of your fitrah. Say this prayer — and mean it. Allah promised to guide those who sincerely seek guidance.",
        },
        {
            "arabic": "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
            "reference": "Qur'an 94:6",
            "translation": "Indeed, with hardship will be ease.",
            "story_context": "Salman Al-Farisi (RA) wandered from Persia to Syria, from teacher to teacher, enslaved along the way, searching for truth for over 20 years. At every stage he could have said 'I am too lost.' But each 'wrong turn' was actually the path. The hardship of his journey was WITH ease — carrying him toward the Prophet ﷺ.",
            "personal_bridge": "You are not at the end of the road. You are in the middle of Salman's journey. The confusion and searching you feel right now is the path itself — not a detour from it.",
        },
    ],
    "sinful": [
        {
            "arabic": "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا",
            "reference": "Qur'an 39:53",
            "translation": "Say: O My servants who have transgressed against themselves — do not despair of the mercy of Allah. Indeed, Allah forgives all sins.",
            "story_context": "A man had killed 99 people and then a 100th. He sought repentance but was told he was beyond forgiveness. He kept searching until a wise man told him: 'Who can stand between you and repentance? Go toward goodness.' He died on that journey — and angels of mercy carried his soul. This verse was revealed for exactly that level of sin. ALL sins.",
            "personal_bridge": "Allah said 'all sins' — not most, not some. All. This verse was specifically placed in the Quran for the person who feels too far gone. If you feel that — this verse is literally addressed to you. Come back.",
        },
        {
            "arabic": "وَإِنِّي لَغَفَّارٌ لِّمَن تَابَ وَآمَنَ وَعَمِلَ صَالِحًا ثُمَّ اهْتَدَىٰ",
            "reference": "Qur'an 20:82",
            "translation": "And indeed, I am the Perpetual Forgiver of whoever repents and believes and does righteousness and then continues in guidance.",
            "story_context": "Umar ibn al-Khattab (RA) — before Islam — buried his daughter alive and was one of the fiercest enemies of the Prophet ﷺ. He set out to murder the Prophet ﷺ on the day he became Muslim. Yet within hours of hearing Quranic verses, this same man was weeping at the Prophet's door. And he became one of the greatest in Islam. No past is a closed door.",
            "personal_bridge": "Your worst chapter is not your final chapter. Umar's worst day became the beginning of his greatest life. Turn back to Allah — and this verse is your guarantee of what He will do.",
        },
    ],
    "heartbroken": [
        {
            "arabic": "فَصَبْرٌ جَمِيلٌ ۖ وَاللَّهُ الْمُسْتَعَانُ عَلَىٰ مَا تَصِفُونَ",
            "reference": "Qur'an 12:18",
            "translation": "So patience is most fitting. And Allah is the one sought for help against what you describe.",
            "story_context": "Prophet Yaqub (AS) said these words the moment his sons brought him Yusuf's blood-stained shirt — the worst news a father could receive. His response was not a breakdown. It was not anger. He said: 'beautiful patience' — sabr jamil — a patience so graceful it has no bitterness in it. And then he turned only to Allah for help.",
            "personal_bridge": "The heartbreak you're carrying right now is real — just like Yaqub's. Beautiful patience doesn't mean you stop feeling it. It means you feel it, and still choose Allah. He is the only one who can help with what you are describing.",
        },
        {
            "arabic": "عَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ",
            "reference": "Qur'an 2:216",
            "translation": "Perhaps you dislike a thing and it is good for you.",
            "story_context": "The Prophet ﷺ and Khadijah (RA) were married for 25 years — she was his greatest love. When she passed, his grief was unlike any he had shown. Yet that loss began a new chapter: he later married Aisha (RA), whose knowledge preserved half of Islam's fiqh. The Year of Sorrow led directly to the Night Journey. What felt like the worst ended up being the door to what was best.",
            "personal_bridge": "You cannot see from your current position what Allah sees. What feels like loss right now may be Allah's protection from something worse, or His redirection toward something better than you have imagined.",
        },
    ],
    "grateful": [
        {
            "arabic": "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
            "reference": "Qur'an 14:7",
            "translation": "If you are grateful, I will surely give you more.",
            "story_context": "Prophet Sulayman (AS) had the greatest kingdom any human has ever held — armies of humans, jinn, and birds; command over the wind; the most magnificent throne. Yet when he saw his throne brought to him in an instant, his first words were: 'This is from the favor of my Lord — to test whether I will be grateful or ungrateful.' The most blessed man in history's first thought was gratitude.",
            "personal_bridge": "Gratitude is not just a feeling — it is a key Allah gave you. The more you use it, the more He opens. This is not a figure of speech. It is a divine promise. What can you find to thank Him for right now?",
        },
        {
            "arabic": "وَاشْكُرُوا نِعْمَتَ اللَّهِ إِن كُنتُمْ إِيَّاهُ تَعْبُدُونَ",
            "reference": "Qur'an 16:114",
            "translation": "And be grateful for the favor of Allah, if it is Him that you worship.",
            "story_context": "This verse came in the context of blessings of food, provision, and life. The Quran's point: gratitude IS worship. When you look at what you have and thank Allah — that act itself is ibadah. The companions would thank Allah even for the prick of a thorn, because it carried reward.",
            "personal_bridge": "Whatever goodness brought you here — your health, your heart that still seeks Allah, the air you're breathing — it is all from Him. Name one thing out loud right now. That naming is worship.",
        },
    ],
    "motivated": [
        {
            "arabic": "إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ",
            "reference": "Qur'an 13:11",
            "translation": "Indeed, Allah will not change the condition of a people until they change what is in themselves.",
            "story_context": "After the Battle of Badr — where 313 ill-equipped Muslims defeated 1,000 — and Uhud, where they suffered loss after disobeying orders — the Quran showed them the pattern: your inner state determines your outer result. The companions who changed themselves became the generation that changed the world.",
            "personal_bridge": "The change you want to see starts with the decision you make right now. Allah is waiting to move — but He moves in response to your move. What is the one internal change that, if made, would unlock everything else?",
        },
        {
            "arabic": "وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ",
            "reference": "Qur'an 53:39",
            "translation": "And that there is not for man except that for which he strives.",
            "story_context": "Bilal (RA) was a slave with no power, no tribe, no resources. But he had action — he said 'Ahad' with every breath and refused to stop. That striving — which looked like nothing from outside — became the foundation of his entire legacy. He became the first mu'adhin of Islam. Standing atop the Kaaba at the conquest of Makkah.",
            "personal_bridge": "Your effort is not wasted. Allah tracks every step. The striving itself — even before the result — is counted and rewarded. Start. Even small. Even now.",
        },
    ],
    "financial": [
        {
            "arabic": "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ",
            "reference": "Qur'an 65:2-3",
            "translation": "And whoever fears Allah — He will make for him a way out, and will provide for him from where he does not expect.",
            "story_context": "A companion came to the Prophet ﷺ with his son taken captive and no means to free him. The Prophet ﷺ told him: 'Have taqwa of Allah, make du'a, and be patient.' Within days — without any plan, without any money — his son escaped and returned with camels from the enemy's own herd. Provision from where he never calculated.",
            "personal_bridge": "The financial stress you're carrying right now — Allah already has the solution. It may come from a direction you have not thought of. Your job is taqwa and du'a. His job is the way out from where you don't expect.",
        },
        {
            "arabic": "وَفِي السَّمَاءِ رِزْقُكُمْ وَمَا تُوعَدُونَ",
            "reference": "Qur'an 51:22",
            "translation": "And in the heaven is your provision and whatever you are promised.",
            "story_context": "The Prophet ﷺ told of birds who leave their nests in the morning with empty stomachs and return full in the evening — because they trusted Allah and went out. They didn't stay in the nest worrying. They moved. And their rizq found them. Your provision is already written in the heavens — it's looking for you too.",
            "personal_bridge": "Your rizq is not dependent on any one door staying open. It is already decreed. Keep moving, keep trusting, and it will reach you — the way it reaches every bird that leaves its nest in the morning.",
        },
    ],
    "confused": [
        {
            "arabic": "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
            "reference": "Qur'an 65:3",
            "translation": "And whoever relies upon Allah — then He is sufficient for him.",
            "story_context": "When Abu Bakr (RA) was confused about how to act after the Prophet ﷺ passed — the greatest crisis the Muslim community had ever faced, with some tribes leaving Islam, Umar in denial — Abu Bakr's clarity came not from having all the answers but from trusting Allah first. He said: 'Whoever worshipped Muhammad — Muhammad has died. Whoever worships Allah — Allah is alive and never dies.' That clarity came through tawakkul.",
            "personal_bridge": "You don't need to see the full path. You need to take the next step with Allah. Clarity doesn't always come before the decision — sometimes it comes through the trust.",
        },
        {
            "arabic": "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً",
            "reference": "Qur'an 3:8",
            "translation": "Our Lord, do not let our hearts deviate after You have guided us, and grant us from Yourself mercy.",
            "story_context": "This was the prayer of the companions who had already received guidance but feared losing it — they knew that clarity is a gift, not a permanent possession. Even the most knowledgeable companions prayed to be kept on the straight path. Confusion is not the absence of faith — it is the invitation to ask Allah for clarity.",
            "personal_bridge": "Make this du'a right now. The people of knowledge, the companions, the guided ones — they all made it. Your confusion is a signal to ask Allah for clarity, not to panic that you've lost your way.",
        },
    ],
    "angry": [
        {
            "arabic": "وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",
            "reference": "Qur'an 3:134",
            "translation": "Those who restrain anger and pardon people — and Allah loves the doers of good.",
            "story_context": "A man came to the Prophet ﷺ and asked for advice. The Prophet ﷺ said: 'Do not be angry.' The man asked again. The Prophet ﷺ said the same. Three times. The entire wisdom the Prophet ﷺ gave in that moment was: control anger. Not because it doesn't matter — but because the one who controls it controls everything.",
            "personal_bridge": "What you're angry about may be completely justified. But the reward for swallowing that anger for Allah's sake? Allah's love. Not approval. Not reward. His actual love. Is what you're angry about worth giving that up?",
        },
        {
            "arabic": "خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ",
            "reference": "Qur'an 7:199",
            "translation": "Take what is given freely, enjoin what is good, and turn away from the ignorant.",
            "story_context": "This verse came in a context of the Prophet ﷺ being insulted, mocked, and provoked — again and again. Allah's guidance for how to handle ignorant provocation was not retaliation. It was: take the easy path, do good, and walk away from fools. The Prophet ﷺ once had Umar (RA) ask Jibreel (AS) what this verse meant. Jibreel said: forgive those who wrong you, give to those who deprive you, maintain ties with those who cut you off.",
            "personal_bridge": "Whoever or whatever made you angry — that person or situation has already taken enough from you. Don't let them take your peace, your akhirah, and your connection to Allah too. Turn away, and let Allah handle it.",
        },
    ],
    "default": [
        {
            "arabic": "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
            "reference": "Qur'an 94:5-6",
            "translation": "Indeed, with hardship will be ease. Indeed, with hardship will be ease.",
            "story_context": "Revealed when the Prophet ﷺ was at one of his lowest — burdened, mocked, and unsure of what lay ahead. Allah's response was not to remove the hardship but to reveal what was already with it: ease. Not after. With. Right now, alongside whatever you are going through.",
            "personal_bridge": "Allah said this twice — one hardship cannot overpower two eases. Whatever you are carrying right now, ease is already with you. You may not see it yet, but it is there.",
        },
        {
            "arabic": "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
            "reference": "Qur'an 13:28",
            "translation": "Verily, in the remembrance of Allah do hearts find rest.",
            "story_context": "The early Muslims were being persecuted in Makkah — hearts shattered from grief, fear, and loss. In their darkest moment, Allah gave them not a battle plan, not relief from the enemy — He gave them this. A divine prescription. The cure for a restless heart is His remembrance.",
            "personal_bridge": "Whatever is unsettled in your heart right now — this is Allah's answer to it. His remembrance is the cure. Not time. Not distraction. Him.",
        },
    ],
}

# ── Hadith dataset ────────────────────────────────────────────────────────────

HADITHS = {
    "stressed": [
        {"text": "If you rely upon Allah with true reliance, He will provide for you as He provides for the birds. They go out in the morning with empty stomachs and return in the evening full.", "source": "Tirmidhi", "grade": "Sahih"},
        {"text": "How wonderful is the affair of the believer, for his affairs are all good. If something good happens to him, he is thankful, and that is good for him. If something bad happens to him, he bears it with patience, and that is good for him.", "source": "Muslim", "grade": "Sahih"},
        {"text": "Whoever is patient, Allah will give him patience, and no one is given a better or vaster gift than patience.", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "No calamity befalls a Muslim but that Allah expiates some of his sins because of it, even if it were the prick from a thorn.", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "The greatest reward comes with the greatest trial. When Allah loves a people, He tests them.", "source": "Tirmidhi & Ibn Majah", "grade": "Hasan"},
    ],
    "sad": [
        {"text": "No fatigue, nor disease, nor sorrow, nor sadness, nor hurt, nor distress befalls a Muslim, even if it were the prick he receives from a thorn, but that Allah expiates some of his sins for that.", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "Allah does not look at your forms or your wealth, but He looks at your hearts and your deeds.", "source": "Muslim", "grade": "Sahih"},
        {"text": "Allah says: I am with My servant when he remembers Me and his lips move with My mention.", "source": "Bukhari", "grade": "Sahih"},
        {"text": "Verily, when Allah loves a servant, He tests him. Whoever accepts it, Allah is pleased with him, and whoever complains, Allah is displeased.", "source": "Tirmidhi", "grade": "Hasan"},
        {"text": "The dua of a person for his Muslim brother in his absence is answered. Near his head there is an angel appointed to say 'Ameen, and may you have the same.'", "source": "Muslim", "grade": "Sahih"},
    ],
    "anxious": [
        {"text": "Whoever wakes up in the morning secure in his property, healthy in his body, and has his food for the day — it is as if the whole world has been given to him.", "source": "Tirmidhi", "grade": "Sahih"},
        {"text": "Seek help through patience and prayer. Indeed, Allah is with the patient.", "source": "Quran 2:153", "grade": "Authentic"},
        {"text": "Take advantage of five things before five: your youth before old age, your health before sickness, your wealth before poverty, your free time before becoming busy, and your life before death.", "source": "Hakim", "grade": "Sahih"},
        {"text": "Make things easy, do not make things difficult. Give glad tidings and do not drive people away.", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "Whoever suppresses his anger when he is able to express it, Allah will fill his heart with satisfaction and faith.", "source": "Abu Dawud", "grade": "Hasan"},
    ],
    "confused": [
        {"text": "Whoever Allah wishes good for, He gives him deep understanding of the religion.", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "Consult. For a people never consulted except that Allah guided them to the best of what they faced.", "source": "Abu Dawud", "grade": "Hasan"},
        {"text": "When one of you intends to do something, let him pray two rak'ahs of non-obligatory prayer, then say the dua of istikhara.", "source": "Bukhari", "grade": "Sahih"},
        {"text": "Leave that which makes you doubt for that which does not make you doubt.", "source": "Tirmidhi & Nasai", "grade": "Sahih"},
        {"text": "Seek the fatwa from your heart — righteousness is that which the soul feels at ease with.", "source": "Ahmad", "grade": "Hasan"},
    ],
    "lonely": [
        {"text": "The believer is the mirror of his brother. He protects him against loss and defends him in his absence.", "source": "Abu Dawud", "grade": "Sahih"},
        {"text": "A person is upon the religion of his close friend, so let each of you look at whom he takes as a close friend.", "source": "Abu Dawud & Tirmidhi", "grade": "Hasan"},
        {"text": "None of you truly believes until he loves for his brother what he loves for himself.", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "Allah says: I am with My servant as long as he remembers Me and his lips move in My remembrance.", "source": "Bukhari", "grade": "Sahih"},
        {"text": "The likeness of the believers in their mutual love, mercy, and compassion is like that of a body — when one limb aches, the whole body responds with sleeplessness and fever.", "source": "Bukhari & Muslim", "grade": "Sahih"},
    ],
    "grateful": [
        {"text": "If you are grateful, I will surely give you more. (Quran 14:7) — and whoever is not grateful to people is not grateful to Allah.", "source": "Abu Dawud & Tirmidhi", "grade": "Sahih"},
        {"text": "Look at those who are below you and do not look at those who are above you, for it is more suitable that you should not consider as less the blessings of Allah.", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "Whoever does not thank people does not thank Allah.", "source": "Abu Dawud & Tirmidhi", "grade": "Sahih"},
        {"text": "The first one to be called on the Day of Resurrection will be a man given abundant blessings. He will be asked: 'Were you not given every blessing?' He will say yes. He will be asked: 'What did you do with it?' Let it not be that we failed in gratitude.", "source": "Muslim", "grade": "Sahih"},
        {"text": "Whoever wakes up in the morning physically well, secure in their dwelling, and with food for that day — it is as if the whole world has been gathered for them.", "source": "Tirmidhi", "grade": "Hasan"},
    ],
    "motivated": [
        {"text": "Allah does not change the condition of a people until they change what is in themselves.", "source": "Quran 13:11", "grade": "Authentic"},
        {"text": "The strong believer is better and more beloved to Allah than the weak believer, while there is good in both. Be eager for what benefits you.", "source": "Muslim", "grade": "Sahih"},
        {"text": "Perform deeds within your capacity. Allah does not tire of giving reward until you tire of doing good.", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "Indeed, Allah loves that when any of you does a deed, he should do it with excellence.", "source": "Bayhaqi", "grade": "Sahih"},
        {"text": "Make use of five before five: your youth before old age, your health before sickness, your wealth before poverty, your free time before you are busy, and your life before death.", "source": "Hakim", "grade": "Sahih"},
    ],
    "sinful": [
        {"text": "O My servants who have transgressed against themselves — do not despair of the mercy of Allah. Indeed, Allah forgives all sins.", "source": "Quran 39:53", "grade": "Authentic"},
        {"text": "Every son of Adam sins, and the best of those who sin are those who repent.", "source": "Tirmidhi", "grade": "Sahih"},
        {"text": "When a servant commits a sin, a black spot appears on his heart. If he repents, his heart is polished. If he returns to sin, the spot grows.", "source": "Tirmidhi", "grade": "Hasan"},
        {"text": "Allah extends His hand at night to accept the repentance of those who sinned during the day, and extends His hand during the day to accept the repentance of those who sinned at night.", "source": "Muslim", "grade": "Sahih"},
        {"text": "Follow up a bad deed with a good deed and it will wipe it out. And behave well towards people.", "source": "Tirmidhi", "grade": "Hasan"},
    ],
    "lost": [
        {"text": "Indeed, with hardship will be ease. Indeed, with hardship will be ease.", "source": "Quran 94:5-6", "grade": "Authentic"},
        {"text": "Whoever follows a path in pursuit of knowledge, Allah will make a path to Jannah easy for him.", "source": "Muslim", "grade": "Sahih"},
        {"text": "Ask Allah for guidance and steadfastness. Indeed, guidance and steadfastness are from Allah.", "source": "Muslim", "grade": "Sahih"},
        {"text": "The parable of the five prayers is like a flowing river at your door in which you wash five times a day. Would any dirt remain?", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "Hold fast to the Quran and my Sunnah, and you will never go astray.", "source": "Hakim", "grade": "Sahih"},
    ],
    "depressed": [
        {"text": "Your Lord has not taken leave of you, nor has He detested you. (Quran 93:3) — this was revealed when the Prophet ﷺ felt abandoned. He was not. And neither are you.", "source": "Quran 93:3", "grade": "Authentic"},
        {"text": "Verily, with hardship comes ease. Allah will not place on a soul more than it can bear.", "source": "Quran 94:5, 2:286", "grade": "Authentic"},
        {"text": "The Prophet ﷺ said: There is no disease that Allah has created except that He also has created its treatment.", "source": "Bukhari", "grade": "Sahih"},
        {"text": "Make dua to Allah and be certain of being answered. Know that Allah does not respond to a dua from a heedless, inattentive heart.", "source": "Tirmidhi", "grade": "Hasan"},
        {"text": "Allah is more joyful at the repentance and return of His servant than one of you who loses their camel in the desert and then suddenly finds it.", "source": "Bukhari & Muslim", "grade": "Sahih"},
    ],
    "heartbroken": [
        {"text": "Perhaps you dislike a thing and it is good for you; and perhaps you love a thing and it is bad for you. Allah knows and you do not know.", "source": "Quran 2:216", "grade": "Authentic"},
        {"text": "Whoever is patient, Allah will grant him patience. No one is given a gift better than patience.", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "Allah does not look at your forms or your wealth, but He looks at your hearts and your deeds.", "source": "Muslim", "grade": "Sahih"},
        {"text": "The Prophet ﷺ said when his son Ibrahim passed away: 'The eyes shed tears, the heart is grieved, and we do not say except that which pleases our Lord.'", "source": "Bukhari", "grade": "Sahih"},
        {"text": "Verily, Allah is with those who are patient. And He will not waste the reward of those who do good.", "source": "Quran 11:115", "grade": "Authentic"},
    ],
    "financial": [
        {"text": "And whoever fears Allah — He will make for him a way out and will provide for him from where he does not expect.", "source": "Quran 65:2-3", "grade": "Authentic"},
        {"text": "If you rely upon Allah with true reliance, He will provide for you as He provides for the birds.", "source": "Tirmidhi", "grade": "Sahih"},
        {"text": "Giving charity does not decrease wealth. Allah increases the one who pardons others in honour. And whoever humbles himself for Allah — Allah raises him.", "source": "Muslim", "grade": "Sahih"},
        {"text": "Seek sustenance by giving in charity.", "source": "Bayhaqi", "grade": "Hasan"},
        {"text": "Whoever makes the Hereafter his concern, Allah will make richness in his heart and gather for him his affairs. But whoever makes the dunya his concern, Allah will put poverty before his eyes.", "source": "Tirmidhi", "grade": "Sahih"},
    ],
    "angry": [
        {"text": "The strong is not the one who overcomes others by his strength. The strong is the one who controls himself while in anger.", "source": "Bukhari", "grade": "Sahih"},
        {"text": "Do not become angry. He repeated this three times. (The Prophet ﷺ's most repeated advice on character.)", "source": "Bukhari", "grade": "Sahih"},
        {"text": "When one of you becomes angry while standing, let him sit down. If the anger leaves, good. If not, let him lie down.", "source": "Ahmad & Abu Dawud", "grade": "Sahih"},
        {"text": "Anger is from the shaytan, and the shaytan was created from fire. Water extinguishes fire, so if any of you becomes angry let him perform wudu.", "source": "Abu Dawud", "grade": "Sahih"},
        {"text": "Whoever controls his anger when he is able to act upon it, Allah will call him before all of creation and let him choose whichever hoor al-ayn he wishes.", "source": "Abu Dawud & Tirmidhi", "grade": "Hasan"},
    ],
    "okay": [
        {"text": "How wonderful is the affair of the believer — his affairs are all good.", "source": "Muslim", "grade": "Sahih"},
        {"text": "Look at those who are below you and do not look at those above you, for it is more suitable that you should not consider as less the blessings of Allah.", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "Do not belittle any good deed, even meeting your brother with a cheerful face.", "source": "Muslim", "grade": "Sahih"},
        {"text": "Perform deeds within your capacity. The most beloved deed to Allah is the most regular, even if it is small.", "source": "Bukhari & Muslim", "grade": "Sahih"},
    ],
    "sick": [
        {"text": "There is no disease that Allah has created except that He also has created its treatment.", "source": "Bukhari", "grade": "Sahih"},
        {"text": "No Muslim is afflicted with harm — even a thorn that pricks him — but that Allah expiates his sins because of it.", "source": "Bukhari & Muslim", "grade": "Sahih"},
        {"text": "When visiting the sick, the Prophet ﷺ would say: 'No harm, purification inshaAllah.'", "source": "Bukhari", "grade": "Sahih"},
        {"text": "Illness purifies the believer just as bellows purify iron from its impurities.", "source": "Ahmad", "grade": "Hasan"},
    ],
    "default": [
        {"text": "Indeed, Allah is with the patient.", "source": "Quran 2:153", "grade": "Authentic"},
        {"text": "Verily, with hardship comes ease.", "source": "Quran 94:5-6", "grade": "Authentic"},
        {"text": "How wonderful is the affair of the believer, for his affairs are all good.", "source": "Muslim", "grade": "Sahih"},
        {"text": "Seek help through patience and prayer. Allah is with those who are patient.", "source": "Quran 2:153", "grade": "Authentic"},
    ],
}

# ── Sahaba & Prophet Stories (lists — 3 per mood, picked randomly) ─────────

STORIES = {
    "stressed": [
        {
            "title": "Abdur-Rahman bin Awf (RA) — From Nothing to Everything",
            "companion": "Abdur-Rahman bin Awf (RA)",
            "story": "When Abdur-Rahman bin Awf (RA) migrated to Madinah, he arrived with nothing — his entire wealth left behind in Makkah. When his Ansari brother offered to split everything, Abdur-Rahman said: 'May Allah bless you. Just show me the marketplace.' He started with nothing but truth, hard work, and trust in Allah. Through tawakkul and action together, he became one of the wealthiest companions in history. He once donated 700 camels loaded with goods in a single act of charity. His secret? He never separated dua from effort.",
            "lesson": "Rizq comes with trust in Allah and effort. Hard work + Tawakkul = Blessings from unexpected directions."
        },
        {
            "title": "The Prophet ﷺ in the Cave of Hira — Trembling But Trusting",
            "companion": "Prophet Muhammad ﷺ",
            "story": "When the first revelation came, the Prophet ﷺ trembled and rushed home, crying 'Cover me! Cover me!' He was overwhelmed, stressed, and unsure. Khadijah (RA) held him and said: 'Allah will never disgrace you. You maintain family ties, bear the burdens of others, earn for the poor, and honour your guests.' In his most stressed moment, his character was his evidence. Allah's plan was already unfolding — he just couldn't see it yet.",
            "lesson": "Stress often precedes breakthrough. Your character in difficulty is your proof that Allah is working through you."
        },
        {
            "title": "Hajar (AS) — Running Between Two Mountains",
            "companion": "Hajar (AS), wife of Ibrahim (AS)",
            "story": "Hajar (AS) was left alone in a barren desert with her infant son Ismail. No water. No people. No resources. She ran seven times between Safa and Marwa searching for help — not sitting in despair, but moving, seeking, trusting. Then Zamzam burst from the earth beneath her child's feet. Today, millions of pilgrims run those same seven times in her honour. Her panic became a pillar of Islam.",
            "lesson": "Take action while trusting Allah. Move between your 'Safa and Marwa' — your answer may already be under your feet."
        },
    ],
    "sad": [
        {
            "title": "Prophet Ayyub (AS) — Patience Beyond Measure",
            "companion": "Prophet Ayyub (AS)",
            "story": "Prophet Ayyub (AS) was tested with loss of wealth, children, and health — all at once. For years he endured, yet never complained against Allah. When he finally called out: 'Indeed, adversity has touched me, and You are the Most Merciful of the merciful,' Allah restored everything and doubled it. His test was not a punishment — it was elevation. Allah said about him: 'We found him patient, an excellent servant. Indeed he was one who repeatedly turned back to Allah.'",
            "lesson": "Your pain is not forgotten. Your patience is being written. Allah's reward for those who endure is beyond imagination."
        },
        {
            "title": "Khadijah (RA) — Strength Through Loss",
            "companion": "Khadijah bint Khuwaylid (RA)",
            "story": "Khadijah (RA) lost her previous husbands, faced a society that undervalued women, and later endured the Year of Sorrow alongside the Prophet ﷺ, watching her people suffer. Yet she was the first to believe, the first to comfort, and the one who gave everything. When she passed, the Prophet ﷺ said she was one of four greatest women of all time. Her sadness never broke her — it deepened her. Her grief became a channel for love and sacrifice.",
            "lesson": "Your sadness, when carried with faith, becomes a form of strength and depth that transforms those around you."
        },
        {
            "title": "Prophet Yaqub (AS) — Grieving but Never Despairing",
            "companion": "Prophet Yaqub (AS)",
            "story": "Prophet Yaqub (AS) lost his beloved son Yusuf, then years later feared losing Binyamin too. His grief was so intense his eyes turned white from crying. Yet he said: 'I only complain of my suffering and my grief to Allah.' He did not despair. He did not stop praying. He said: 'Do not despair of relief from Allah.' And after decades of grief, he embraced his son Yusuf (AS) in Egypt — tears of joy replacing tears of sorrow.",
            "lesson": "Grief expressed to Allah is not weakness — it is worship. He hears every tear. Relief comes, even after decades."
        },
    ],
    "anxious": [
        {
            "title": "Prophet Musa (AS) — Fear Turned into Victory",
            "companion": "Prophet Musa (AS)",
            "story": "Before confronting Pharaoh's magicians, Prophet Musa (AS) felt fear — the Quran tells us his chest tightened. Yet Allah said: 'Do not be afraid. You are superior.' And at the Red Sea, with Pharaoh's army closing in, his people cried: 'We are overtaken!' Musa (AS) said: 'No! Indeed, with me is my Lord; He will guide me.' The sea split open. Tawakkul is not the absence of fear — it is moving forward despite it.",
            "lesson": "Fear is human. Tawakkul is the decision to trust Allah and move anyway. When you do, Allah opens the sea."
        },
        {
            "title": "Abu Bakr (RA) in the Cave — Anxious but Trusting",
            "companion": "Abu Bakr As-Siddiq (RA)",
            "story": "During the Hijra, Abu Bakr (RA) and the Prophet ﷺ hid in the Cave of Thawr while their enemies searched above them. Abu Bakr whispered with deep anxiety: 'O Messenger of Allah, if one of them looks at his feet, he will see us!' He was genuinely afraid. The Prophet ﷺ replied with certainty: 'O Abu Bakr, what do you think of two whose third is Allah?' At that moment, the spider had woven its web, a bird had laid eggs — and the searchers turned away. Allah protected them through means no one expected.",
            "lesson": "Your anxiety is valid. But when Allah is your third companion, no army can reach you. He works through means you cannot see."
        },
        {
            "title": "Asiyah (AS) — Calm in the Most Dangerous Place",
            "companion": "Asiyah bint Muzahim (AS), wife of Pharaoh",
            "story": "Asiyah (AS) lived in Pharaoh's palace — the most dangerous place for a believer. Married to the most powerful tyrant on earth, yet she secretly believed in Allah and raised the Prophet Musa (AS) under Pharaoh's own roof. Her inner peace came not from her surroundings but from her connection with Allah. When Pharaoh discovered her faith and tortured her, her final prayer was: 'My Lord, build me a house near You in Paradise.' Allah showed her the house before she died.",
            "lesson": "Peace of heart is not about your circumstances — it is about your connection with Allah. That peace cannot be taken from you."
        },
    ],
    "confused": [
        {
            "title": "Abu Bakr (RA) — Certainty Without Proof",
            "companion": "Abu Bakr As-Siddiq (RA)",
            "story": "When the Prophet ﷺ announced the Night Journey, many demanded proof. Abu Bakr was asked: 'Do you believe this?' He replied: 'If he said it, I believe it — without hesitation.' His certainty was not based on understanding every detail but on who was speaking. This clarity-through-trust earned him the title 'As-Siddiq' — the Truthful One. His life's lesson: when you cannot see the path, trust the guide.",
            "lesson": "Clarity comes through trust, not complete understanding. Sometimes the wisest move is to believe and take the next step."
        },
        {
            "title": "Salman Al-Farisi (RA) — A Lifetime of Searching",
            "companion": "Salman Al-Farisi (RA)",
            "story": "Salman (RA) was born into a Zoroastrian family in Persia. He felt something was missing and traveled alone from Persia to Syria to Iraq following priests and scholars seeking truth. He was enslaved, lost, and confused for years. Yet he never stopped searching. Each teacher pointed him to the next, until one said: 'Look to Arabia — a Prophet is coming.' Salman was enslaved when the Prophet ﷺ came to Madinah, but eventually earned his freedom and sat beside the Prophet ﷺ. His 20-year search was not wasted — it was his path.",
            "lesson": "Confusion is not failure. It is often the beginning of a journey that leads to something real. Keep searching — your truth is ahead."
        },
        {
            "title": "Ibrahim (AS) — Seeking Truth Through Questioning",
            "companion": "Prophet Ibrahim (AS)",
            "story": "Prophet Ibrahim (AS) grew up surrounded by idol worship. He questioned everything — looking at the stars, the moon, the sun — testing them all as possible gods. When each set or disappeared, he said: 'I do not love things that set.' He arrived at pure tawhid through sincere questioning, not through blind following. Allah did not punish his questioning — He guided him to truth through it, and made him 'Khalilullah' — the close friend of Allah.",
            "lesson": "Sincere questioning in search of truth is not doubt — it is the path Ibrahim (AS) walked to become the closest friend of Allah."
        },
    ],
    "lonely": [
        {
            "title": "Prophet Yusuf (AS) — Alone in Every Way",
            "companion": "Prophet Yusuf (AS)",
            "story": "Prophet Yusuf (AS) was thrown into a well by his brothers, sold into slavery, falsely accused by Zulaikha, and imprisoned for years — innocent, alone, forgotten. At every stage, he was abandoned by people. Yet the Quran says: 'Thus We established Yusuf in the land.' Allah was orchestrating his rise through every descent. His loneliness became preparation. His prison became a palace waiting room. He emerged as the most powerful man in Egypt — not despite his loneliness, but through it.",
            "lesson": "Loneliness is not abandonment. Allah is closer to you now than you realize. Your current position is preparation, not punishment."
        },
        {
            "title": "The Prophet ﷺ After Khadijah (RA) — Grief and Continuity",
            "companion": "Prophet Muhammad ﷺ",
            "story": "When Khadijah (RA) passed, the Prophet ﷺ called it the 'Year of Sorrow.' He had lost his greatest companion, supporter, and beloved. Yet he continued. He kept her memory alive — years later he would still honor her friends, give gifts in her name, and speak of her love. His loneliness did not break him — it deepened his capacity for love. And Allah continued to send him support through new companions, until his mission was complete.",
            "lesson": "Loneliness after loss is real. But Allah sends new forms of companionship. His support never stops — it just changes shape."
        },
        {
            "title": "Bilal (RA) — Alone in His Faith, Towering in His Strength",
            "companion": "Bilal ibn Rabah (RA)",
            "story": "Bilal (RA) was a slave in Makkah with no family support, no tribe protection, and no power. When he embraced Islam, he was brutally tortured alone in the desert while his master tried to break him. Yet his voice rang out 'Ahad! Ahad!' — One God. He had no worldly companion in that moment — only Allah. That aloneness with Allah gave him a strength that no human company could. He was freed, rose to become the first mu'adhin, and at the conquest of Makkah, he was the one who stood atop the Kaaba and called the adhan.",
            "lesson": "Being alone with Allah is not weakness — it is the most powerful companionship in existence. From that place, mountains move."
        },
    ],
    "sinful": [
        {
            "title": "Umar ibn al-Khattab (RA) — The Greatest Transformation",
            "companion": "Umar ibn al-Khattab (RA)",
            "story": "Before Islam, Umar (RA) was one of the fiercest opponents of the Prophet ﷺ. He buried his daughter alive, opposed Islam violently, and set out one day to kill the Prophet ﷺ. Within hours — after hearing Quranic verses — this same man fell on his knees weeping, declared the shahada, and became one of Islam's greatest pillars. The Prophet ﷺ said: 'Umar's shadow does not follow him — it is the shaytan that flees from his shadow.' No past is too dark for Allah's mercy to illuminate.",
            "lesson": "Your past does not define your future with Allah. The door of tawbah is always open. Turn back — Allah will run to you."
        },
        {
            "title": "Ka'b ibn Malik (RA) — The Man Who Told the Truth",
            "companion": "Ka'b ibn Malik (RA)",
            "story": "Ka'b (RA) missed the Battle of Tabuk without a valid excuse — a major failure at a critical time. When the Prophet ﷺ returned, Ka'b told the truth while others lied. He was socially boycotted for 50 days — no one spoke to him, not even his closest friends. The earth felt 'vast yet constrained' for him. Yet he held on. Then Allah revealed his forgiveness in the Quran: 'Allah has turned in mercy to the Prophet, the Muhajireen, and the Ansar, and also to the three who were left behind.' His honest repentance earned him an immortal mention in the book of Allah.",
            "lesson": "Honest repentance, even after failure, is better than comfortable lies. Allah honours those who return to Him with truth."
        },
        {
            "title": "The Man Who Killed 99 Then 100 People",
            "companion": "A man from the Children of Israel",
            "story": "A man had killed 99 people and sought repentance. A scholar told him he was beyond forgiveness — so he killed that scholar too (making 100). He then found a wise man who told him: 'Who can stand between you and repentance? Go to such-and-such land where good people live.' He set out on the journey of repentance. He died on the way — but angels of mercy took his soul because his heart had turned toward Allah. The Prophet ﷺ narrated this to teach: no sin is beyond Allah's forgiveness when repentance is sincere.",
            "lesson": "If a man who killed 100 people could receive Allah's mercy through sincere repentance, what does that tell you about your own situation?"
        },
    ],
    "lost": [
        {
            "title": "Salman Al-Farisi (RA) — The Long Search That Led Home",
            "companion": "Salman Al-Farisi (RA)",
            "story": "Salman (RA) left his wealthy Persian home searching for truth — traveling from Persia to Syria, from city to city, following scholar after scholar. He was enslaved, lost everything, yet never stopped moving toward what his heart knew was real. Each teacher pointed forward until one said: 'Look to Arabia — a Prophet is coming who will have the qualities of Ibrahim (AS).' Salman eventually sat at the side of the Prophet ﷺ in Madinah. His decades of feeling lost were not wasted — they were his GPS to the truth.",
            "lesson": "Feeling lost is often the path to being found. Keep moving toward Allah — your search itself is a form of worship."
        },
        {
            "title": "The Prophet ﷺ Before the First Revelation — 40 Years of Preparation",
            "companion": "Prophet Muhammad ﷺ",
            "story": "Before his prophethood, the Prophet ﷺ spent 40 years in Makkah — honest, trustworthy, but without a revealed message. He would go to Cave Hira to reflect alone. No scripture, no community, no clear path — only a deep inner knowing that the idols were wrong and the truth was out there. Those 40 years of quiet, of feeling like something was missing, of reflection in the cave — all of it was preparation. The revelation came when the time was right.",
            "lesson": "Times of searching and feeling without direction are not wasted. They are preparation. Your clarity is coming at exactly the right time."
        },
        {
            "title": "Ibrahim (AS) — Left Alone as a Child to Find Truth",
            "companion": "Prophet Ibrahim (AS)",
            "story": "Ibrahim (AS) grew up in a society where his own father made and sold idols. He felt lost in a world that made no spiritual sense to him. He looked at the stars and thought they were gods — until they set. He looked at the moon — until it disappeared. He looked at the sun — until it set. Each time he felt lost, he was actually getting closer. His honest search led him to pure tawhid. Allah called him 'Khalilullah' — His close friend. His lostness was the road to the deepest closeness.",
            "lesson": "Your feeling of lostness shows your heart has not settled for a lie. Keep searching honestly — the truth will find you."
        },
    ],
    "depressed": [
        {
            "title": "Surah Ad-Duha — When the Prophet ﷺ Felt Abandoned",
            "companion": "Prophet Muhammad ﷺ",
            "story": "There was a period when revelation paused for a long time. The Prophet ﷺ felt deeply unsettled — as though Allah had left him or become displeased with him. His enemies mocked: 'His Lord has abandoned him.' Then Surah Ad-Duha was revealed: 'By the morning brightness and the night when it is still — your Lord has not taken leave of you, nor has He detested you. And the Hereafter is better for you than the first. And your Lord is going to give you, and you will be satisfied.' These verses were sent for exactly the feeling you are feeling right now.",
            "lesson": "Allah has not left you. Silence is not abandonment. He is preparing something better than what came before."
        },
        {
            "title": "Prophet Yunus (AS) — Three Darknesses, One Dua",
            "companion": "Prophet Yunus (AS)",
            "story": "Prophet Yunus (AS) left his people in frustration, boarded a ship, was thrown overboard, and swallowed by a whale. Three darknesses surrounded him — the darkness of the ocean, the darkness of the night, the darkness of the whale's belly. In that most desperate place, he cried: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.' Allah said: 'And had he not been of those who glorify Allah, he would have remained in its belly until the Day they are resurrected.' One dua changed everything.",
            "lesson": "Even in three layers of darkness, one sincere dua reached Allah. Your cry will too. Say it now."
        },
        {
            "title": "Ayyub (AS) — When Everything Was Taken and Hope Remained",
            "companion": "Prophet Ayyub (AS)",
            "story": "Prophet Ayyub (AS) lost his wealth, his children, and his health over years. His wife eventually had to work as a servant to support them. Yet through all of it, he did not curse Allah or lose his connection. His only prayer when he finally called out was: 'Adversity has touched me, and You are the Most Merciful of the merciful.' No long complaint. No bitterness. Just acknowledgment and trust. Allah restored him, gave him more children, and doubled his wealth. The Quran preserves his patience as a model for all of humanity.",
            "lesson": "Depression and loss do not disqualify you from Allah's mercy — they qualify you for a level of closeness and reward that ease cannot give."
        },
    ],
    "heartbroken": [
        {
            "title": "Prophet Yaqub (AS) — Decades of Grief, Then Reunion",
            "companion": "Prophet Yaqub (AS)",
            "story": "Prophet Yaqub (AS) lost his son Yusuf and grieved so intensely that his eyes turned white from weeping. Years passed. Then he feared losing his second son Binyamin too. Yet he never stopped hoping. He told his sons: 'Go and search for Yusuf and his brother, and do not despair of the mercy of Allah.' After decades of heartbreak, he was reunited with Yusuf in Egypt, embraced him, and his sight was restored. The Quran says: 'And his eyes turned white from grief, but he suppressed his sorrow.'",
            "lesson": "Heartbreak expressed to Allah — never despairing — is the exact attitude that preceded Yaqub's (AS) greatest joy. Your reunion may still be coming."
        },
        {
            "title": "The Prophet ﷺ and the Year of Sorrow",
            "companion": "Prophet Muhammad ﷺ",
            "story": "In one year, the Prophet ﷺ lost his beloved wife Khadijah (RA) — his greatest support — and his uncle Abu Talib — his greatest protector. Historians call it 'Aam al-Huzn' — the Year of Sorrow. He was heartbroken. Yet from that same year of loss, Allah gave him the Mi'raj — the Night Journey to the heavens, where he saw things no human had seen. His deepest grief became the doorway to his greatest closeness to Allah.",
            "lesson": "Your heartbreak may be the doorway to something you cannot yet imagine. After the Year of Sorrow came the Night Journey to Heaven."
        },
        {
            "title": "Khadijah (RA) — Loss Before Legacy",
            "companion": "Khadijah bint Khuwaylid (RA)",
            "story": "Khadijah (RA) experienced loss before the Prophet ﷺ — two previous husbands, societal pressure as a widow and businesswoman. Yet she remained dignified, successful, and spiritually intact. When she met Muhammad ﷺ, she proposed to him — a bold act of trust. She became the first Muslim, gave everything in the cause of Islam, and died beloved by Allah and His Prophet. Her previous heartbreaks were not failures — they were the refining of a woman strong enough to be the first pillar of a new faith.",
            "lesson": "Previous heartbreaks do not disqualify you from a beautiful future. They prepare you for it."
        },
    ],
    "financial": [
        {
            "title": "Abdur-Rahman bin Awf (RA) — Building Rizq on Tawakkul",
            "companion": "Abdur-Rahman bin Awf (RA)",
            "story": "After the Hijra, Abdur-Rahman (RA) arrived in Madinah with nothing. His Ansari brother offered him half of everything. He declined and asked only to be shown the marketplace. He started trading with a small amount — honest, hardworking, praying, giving zakah. His wealth grew until the Prophet ﷺ said his caravan entering Madinah shook the city with its size. When he died, he had distributed massive wealth in charity, given horses and camels to fighters, and freed countless slaves — all built from nothing with barakah.",
            "lesson": "True rizq is built on honesty, tawakkul, and continuous action. Allah multiplies what is done for His sake."
        },
        {
            "title": "Hajar (AS) — Finding Water Where There Was None",
            "companion": "Hajar (AS), wife of Ibrahim (AS)",
            "story": "Hajar (AS) was left in the barren valley of Makkah with only a bag of dates and a water skin. When the water ran out, she ran between Safa and Marwa seven times searching. She did not sit and wait — she moved, she acted, she searched. Then Zamzam burst from beneath Ismail's feet. The same valley with no resources became the most visited place on earth. The same woman running in desperation became honored for eternity by millions of pilgrims retracing her steps.",
            "lesson": "Keep moving, keep seeking halal means. The water may burst from a place you didn't expect — but you have to keep running."
        },
        {
            "title": "Uthman ibn Affan (RA) — Generosity as a Path to Barakah",
            "companion": "Uthman ibn Affan (RA)",
            "story": "During a famine, a large caravan of goods arrived in Madinah — merchants offered to buy everything. Uthman (RA) bought the entire caravan for a price above market rate and then distributed it all to the poor for free, saying: 'Allah has given me a better price.' He financed the entire army of Tabuk from his own wealth when the Muslims had nothing. The Prophet ﷺ said: 'Nothing will harm Uthman after today.' His generosity in financial hardship opened doors of barakah that traders' calculation never could.",
            "lesson": "Giving when you feel you have little is the greatest test of trust in Allah — and often the key that unlocks provision."
        },
    ],
    "motivated": [
        {
            "title": "Bilal (RA) — The Man Who Refused to Break",
            "companion": "Bilal ibn Rabah (RA)",
            "story": "Bilal (RA) was an enslaved man with no power, no tribe, no status. Tortured in the desert heat with rocks on his chest, forced to deny Allah. Yet he said: 'Ahad! Ahad!' He was freed by Abu Bakr (RA) and went on to become the first mu'adhin of Islam. The Prophet ﷺ heard his footsteps in Jannah. On the day of the conquest of Makkah — the greatest day of Islamic history — it was Bilal who climbed atop the Kaaba and called the adhan. The man they tried to silence became the voice of the entire Ummah.",
            "lesson": "Your current position does not determine your destination. What they try to crush in you may be your greatest contribution."
        },
        {
            "title": "Khalid ibn al-Walid (RA) — Turning Defeat into Victory",
            "companion": "Khalid ibn al-Walid (RA)",
            "story": "Khalid (RA) was the military genius who broke the Muslim ranks at Uhud before his conversion. After embracing Islam, this same mind and will was channeled into Allah's cause. He became 'Saifullah' — the Sword of Allah — and led Muslims to victories across Syria, Iraq, and Persia. He never lost a battle as a Muslim commander. When he died on a sick bed rather than on the battlefield, he wept — not from fear, but because he wanted to have spent every moment serving Allah. His energy, channeled right, became history.",
            "lesson": "Channel your energy into what matters. The same strength that caused damage before Islam became legendary in its service."
        },
        {
            "title": "Aisha (RA) — The Lifelong Student Who Taught Thousands",
            "companion": "Aisha bint Abi Bakr (RA)",
            "story": "Aisha (RA) used every moment with the Prophet ﷺ as a chance to learn. She memorized hadiths, asked questions, observed, and studied. After his death, she became one of the greatest scholars of Islamic history — teaching men and women alike. Companions traveled to her to learn what they could not learn from anyone else. She preserved and transmitted a huge portion of the Sunnah. Her motivation was sincere — she wanted knowledge to serve Allah and the Ummah.",
            "lesson": "Invest in what will outlast you. Aisha's (RA) motivation to learn became knowledge that guides the Ummah 1,400 years later."
        },
    ],
    "okay": [
        {
            "title": "The Prophet ﷺ in Moments of Ease — Gratitude as Worship",
            "companion": "Prophet Muhammad ﷺ",
            "story": "The Prophet ﷺ was known for his deep gratitude even in ordinary moments. He would stand in voluntary night prayer until his feet swelled. When asked why he prayed so much when Allah had forgiven all his sins, he replied: 'Should I not be a grateful servant?' His 'okay' moments were never wasted — they were filled with dhikr, service, smiling at others, and remembering Allah's blessings. He taught that gratitude for normal blessings is what keeps those blessings coming.",
            "lesson": "Feeling okay is a blessing. Fill this calm with gratitude and small righteous deeds — this is how barakah grows."
        },
        {
            "title": "Umar (RA) — Constant Self-Accountability",
            "companion": "Umar ibn al-Khattab (RA)",
            "story": "When Umar (RA) became Caliph, he was known to walk the streets of Madinah at night checking on his people. Even in peaceful times, he held himself to account constantly. He famously said: 'Reckon with yourselves before you are reckoned with. Weigh your deeds before they are weighed for you.' During stable periods, he used his calm to build systems of justice, establish records, expand welfare, and improve governance. Peace of mind was not leisure for him — it was preparation.",
            "lesson": "Moments of 'okay' are your chance to build, prepare, and account for yourself before Allah does."
        },
    ],
    "default": [
        {
            "title": "The Prophet ﷺ in Taif — Dignity in the Darkest Hour",
            "companion": "Prophet Muhammad ﷺ",
            "story": "After years of hardship in Makkah, the Prophet ﷺ traveled to Taif seeking support. They refused, mocked him, and had children throw stones at him until his blessed feet bled. He sat alone, bleeding, rejected. An angel came offering to destroy the city. The Prophet ﷺ said: 'No. Perhaps from their descendants will come those who worship Allah alone.' And they did — Taif later embraced Islam. His response to his lowest moment was still hope, mercy, and trust in Allah's plan.",
            "lesson": "Even at your lowest, your response defines your elevation. Choose hope. Choose mercy. Trust Allah's plan completely."
        },
        {
            "title": "Prophet Ibrahim (AS) — Thrown into Fire, Emerged in Peace",
            "companion": "Prophet Ibrahim (AS)",
            "story": "When Prophet Ibrahim (AS) refused to worship idols, his people built the largest fire they could and catapulted him into it. As he flew through the air toward the flames, the angel Jibril came asking if he needed anything. Ibrahim (AS) said: 'From you, nothing. From Allah, He knows my state.' He landed in the fire — and Allah commanded: 'O fire, be coolness and safety for Ibrahim.' The fire became a garden. His certainty in Allah turned the most dangerous place into the safest.",
            "lesson": "When you are thrown into your fire, respond as Ibrahim (AS) did: 'Allah knows my state.' That certainty transforms everything."
        },
    ],
}

# ── Duas (lists — 3 per mood, picked randomly, like Hisnul Muslim sections) ──

DUAS = {
    "stressed": [
        {"arabic": "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا", "transliteration": "Allahumma la sahla illa ma ja'altahu sahlan wa anta taj'alul hazna idha shi'ta sahla", "translation": "O Allah, nothing is easy except what You make easy, and You make the difficult easy if You wish.", "source": "Ibn Hibban"},
        {"arabic": "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", "transliteration": "Hasbunallahu wa ni'mal wakeel", "translation": "Allah is sufficient for us, and He is the best Disposer of affairs.", "source": "Quran 3:173 — said by the believers when told the armies were gathering against them"},
        {"arabic": "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", "transliteration": "La hawla wa la quwwata illa billah", "translation": "There is no power and no strength except with Allah.", "source": "Bukhari & Muslim — a treasure from the treasures of Paradise"},
    ],
    "anxious": [
        {"arabic": "حَسْبِيَ اللهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", "transliteration": "Hasbiyallahu la ilaha illa huwa 'alayhi tawakkaltu wa huwa rabbul 'arshil 'azeem", "translation": "Allah is sufficient for me. There is no god but Him. In Him I put my trust. He is the Lord of the Mighty Throne.", "source": "Quran 9:129 — recite 7 times morning and evening"},
        {"arabic": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ", "transliteration": "Allahumma inni a'udhu bika minal-hammi wal-hazan, wa a'udhu bika minal-'ajzi wal-kasal", "translation": "O Allah, I seek refuge in You from anxiety and grief, and I seek refuge in You from incapacity and laziness.", "source": "Bukhari"},
        {"arabic": "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ", "transliteration": "Ya Hayyu ya Qayyumu bi rahmatika astaghith", "translation": "O Ever-Living, O Sustainer — by Your mercy I seek relief.", "source": "Tirmidhi — the Prophet ﷺ taught this when overwhelmed"},
    ],
    "sad": [
        {"arabic": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحُزْنِ وَالْعَجْزِ وَالْكَسَلِ وَالْبُخْلِ وَالْجُبْنِ وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ", "transliteration": "Allahumma inni a'udhu bika minal-hammi wal-huzni wal-'ajzi wal-kasali wal-bukhli wal-jubni wa dhala'id-dayni wa ghalabatir-rijal", "translation": "O Allah, I seek refuge in You from worry, grief, incapacity, laziness, miserliness, cowardice, the burden of debt, and being overpowered by others.", "source": "Bukhari — comprehensive dua of the Prophet ﷺ"},
        {"arabic": "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", "transliteration": "Ala bidhikrillahi tatma'innul qulub", "translation": "Verily, in the remembrance of Allah do hearts find rest.", "source": "Quran 13:28 — recite this repeatedly when sad"},
        {"arabic": "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا", "transliteration": "Inna lillahi wa inna ilayhi raji'un. Allahumma ajurni fi musibati wa akhlif li khayran minha", "translation": "Indeed we belong to Allah, and to Him we shall return. O Allah, reward me in my affliction and replace it with something better.", "source": "Muslim — the Prophet ﷺ said: whoever says this, Allah will replace it with something better"},
    ],
    "lost": [
        {"arabic": "اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي", "transliteration": "Allahumma-hdini wa saddidni", "translation": "O Allah, guide me and make me upright.", "source": "Muslim"},
        {"arabic": "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي", "transliteration": "Rabbi-shrah li sadri wa yassir li amri", "translation": "My Lord, expand my chest and ease my affairs.", "source": "Quran 20:25-26 — the dua of Musa (AS) before the greatest challenge of his life"},
        {"arabic": "اللَّهُمَّ أَرِنَا الْحَقَّ حَقًّا وَارْزُقْنَا اتِّبَاعَهُ وَأَرِنَا الْبَاطِلَ بَاطِلًا وَارْزُقْنَا اجْتِنَابَهُ", "transliteration": "Allahumma arinal-haqqa haqqan warzuqnat-tiba'ah, wa arinal-batila batilan warzuqna ijtinabah", "translation": "O Allah, show us the truth as truth and grant us the ability to follow it, and show us falsehood as falsehood and grant us the ability to avoid it.", "source": "Attributed to the salaf — a du'a of clarity"},
    ],
    "sinful": [
        {"arabic": "أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ", "transliteration": "Astaghfirullaha alladhi la ilaha illa huwal-Hayyul-Qayyumu wa atubu ilayh", "translation": "I seek forgiveness of Allah — there is no god but Him, the Ever-Living, the Sustainer — and I repent to Him.", "source": "Abu Dawud & Tirmidhi — the Prophet ﷺ said: whoever says this, Allah forgives him even if he fled from battle"},
        {"arabic": "رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي", "transliteration": "Rabbi inni zalamtu nafsi faghfir li", "translation": "My Lord, I have wronged myself, so forgive me.", "source": "Quran 28:16 — the words of Musa (AS) after a mistake. Allah forgave him immediately."},
        {"arabic": "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", "transliteration": "La ilaha illa anta subhanaka inni kuntu minaz-zalimin", "translation": "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.", "source": "Quran 21:87 — the dua of Yunus (AS) in the belly of the whale. Allah responded and saved him."},
    ],
    "lonely": [
        {"arabic": "اللَّهُمَّ آنِسْ وَحْشَتِي وَارْحَمْ غُرْبَتِي", "transliteration": "Allahumma anis wahshati warham ghurbati", "translation": "O Allah, comfort my loneliness and have mercy on my state of being a stranger.", "source": "Authentic du'a"},
        {"arabic": "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ", "transliteration": "Wa idha sa'alaka 'ibadi 'anni fa inni qarib", "translation": "And when My servants ask you about Me — indeed I am near.", "source": "Quran 2:186 — Allah answered this question Himself, directly, without intermediary"},
        {"arabic": "اللَّهُمَّ اجْعَلْ لِي مِنْ لَدُنْكَ وَلِيًّا وَاجْعَلْ لِي مِنْ لَدُنْكَ نَصِيرًا", "transliteration": "Allahumma-j'al li min ladunka waliyyan waj'al li min ladunka nasira", "translation": "O Allah, appoint for me from Your presence a protector and appoint for me from Your presence a helper.", "source": "Quran 17:80"},
    ],
    "grateful": [
        {"arabic": "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ", "transliteration": "Rabbi awzi'ni an ashkura ni'matakal-lati an'amta 'alayya wa 'ala walidayya", "translation": "My Lord, inspire me to be grateful for Your favor which You have bestowed upon me and upon my parents.", "source": "Quran 27:19 — the dua of Sulayman (AS)"},
        {"arabic": "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ", "transliteration": "Allahumma ma asbaha bi min ni'matin fa minka wahdaka la sharika laka falakal-hamdu wa lakashshukr", "translation": "O Allah, whatever blessing I have received this morning is from You alone, You have no partner. All praise and thanks be to You.", "source": "Abu Dawud — a morning dua of gratitude"},
        {"arabic": "الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ", "transliteration": "Alhamdulillahil-ladhi bi ni'matihi tatimmus-salihat", "translation": "All praise is for Allah, by whose blessing all good things are completed.", "source": "Ibn Majah — said upon receiving any blessing"},
    ],
    "motivated": [
        {"arabic": "اللَّهُمَّ لَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ وَأَصْلِحْ لِي شَأْنِي كُلَّهُ", "transliteration": "Allahumma la takilni ila nafsi tarfata 'aynin wa aslih li sha'ni kullahu", "translation": "O Allah, do not leave me to myself for even the blink of an eye, and rectify all my affairs.", "source": "Abu Dawud — essential for anyone wanting to do good with sincerity"},
        {"arabic": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا", "transliteration": "Allahumma inni as'aluka 'ilman nafi'an wa rizqan tayyiban wa 'amalan mutaqabbala", "translation": "O Allah, I ask You for beneficial knowledge, good provision, and accepted deeds.", "source": "Ibn Majah — a post-Fajr dua of the Prophet ﷺ"},
        {"arabic": "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", "transliteration": "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar", "translation": "Our Lord, give us good in this world and good in the Hereafter and protect us from the punishment of the Fire.", "source": "Quran 2:201 — the most comprehensive dua in the Quran"},
    ],
    "confused": [
        {"arabic": "اللَّهُمَّ أَلْهِمْنِي رُشْدِي وَأَعِذْنِي مِنْ شَرِّ نَفْسِي", "transliteration": "Allahumma alhimni rushdi wa a'idhni min sharri nafsi", "translation": "O Allah, inspire me with guidance and protect me from the evil of my own soul.", "source": "Tirmidhi"},
        {"arabic": "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ", "transliteration": "Allahumma inni astakhiruka bi'ilmika wa astaqdiruka biqudratika wa as'aluka min fadlikal-'azim", "translation": "O Allah, I seek Your guidance through Your knowledge, I seek Your empowerment through Your power, and I ask You of Your great bounty.", "source": "Bukhari — opening of the Istikhara dua, to be said when confused about a decision"},
        {"arabic": "رَبِّ زِدْنِي عِلْمًا", "transliteration": "Rabbi zidni 'ilma", "translation": "My Lord, increase me in knowledge.", "source": "Quran 20:114 — the only thing Allah directly commanded the Prophet ﷺ to ask for more of"},
    ],
    "depressed": [
        {"arabic": "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", "transliteration": "Ya Hayyu ya Qayyumu bi rahmatika astaghith. Aslih li sha'ni kullahu wa la takilni ila nafsi tarfata 'ayn", "translation": "O Ever-Living, O Sustainer — by Your mercy I seek help. Rectify all my affairs and do not leave me to myself for even the blink of an eye.", "source": "Tirmidhi — the dua the Prophet ﷺ recommended for those in distress"},
        {"arabic": "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", "transliteration": "La ilaha illa anta subhanaka inni kuntu minaz-zalimin", "translation": "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.", "source": "Quran 21:87 — the dua of Yunus (AS) in the darkest place. No Muslim says it but Allah responds."},
        {"arabic": "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ وَأَصْلِحْ لِي شَأْنِي كُلَّهُ", "transliteration": "Allahumma rahmataka arju fala takilni ila nafsi tarfata 'aynin wa aslih li sha'ni kullahu", "translation": "O Allah, I hope for Your mercy — do not leave me to myself for even the blink of an eye, and set all my affairs right.", "source": "Abu Dawud"},
    ],
    "heartbroken": [
        {"arabic": "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا", "transliteration": "Inna lillahi wa inna ilayhi raji'un. Allahumma ajurni fi musibati wa akhlif li khayran minha", "translation": "Indeed we belong to Allah and to Him we return. O Allah, reward me in my affliction and replace it with something better.", "source": "Muslim — Umm Salamah (RA) said this after her husband's death. Allah replaced him with the Prophet ﷺ himself."},
        {"arabic": "اللَّهُمَّ أَعِنِّي عَلَى مَا يُقَرِّبُنِي إِلَيْكَ", "transliteration": "Allahumma a'inni 'ala ma yuqarribuni ilayk", "translation": "O Allah, help me with what brings me closer to You.", "source": "Authentic du'a — heartbreak can become closeness to Allah if channeled right"},
        {"arabic": "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً", "transliteration": "Rabbana la tuzigh qulubana ba'da idh hadaytana wa hab lana min ladunka rahma", "translation": "Our Lord, do not let our hearts deviate after You have guided us, and grant us mercy from Yourself.", "source": "Quran 3:8 — a dua to protect the heart after pain"},
    ],
    "financial": [
        {"arabic": "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ", "transliteration": "Allahumma-kfini bihalaliha 'an haramiha wa aghnini bifadlika 'amman siwak", "translation": "O Allah, suffice me with what You have made lawful against what You have made unlawful, and make me independent of all besides You through Your grace.", "source": "Tirmidhi — the Prophet ﷺ taught this specifically for financial hardship"},
        {"arabic": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْفَقْرِ وَالْقِلَّةِ وَالذِّلَّةِ وَأَعُوذُ بِكَ مِنْ أَنْ أَظْلِمَ أَوْ أُظْلَمَ", "transliteration": "Allahumma inni a'udhu bika minal-faqri wal-qillati wadh-dhillati wa a'udhu bika min an azlima aw uzlam", "translation": "O Allah, I seek refuge in You from poverty, want, and humiliation, and I seek refuge in You from wronging others or being wronged.", "source": "Abu Dawud & Nasai"},
        {"arabic": "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ", "transliteration": "Allahumma barik lana fima razaqtana wa qina 'adhaban-nar", "translation": "O Allah, bless us in what You have provided us, and protect us from the punishment of the Fire.", "source": "Ibn Sunni — said before meals to invite barakah in rizq"},
    ],
    "angry": [
        {"arabic": "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", "transliteration": "A'udhu billahi minash-shaytanir-rajim", "translation": "I seek refuge in Allah from the accursed devil.", "source": "Bukhari & Muslim — the direct prescription of the Prophet ﷺ when angry"},
        {"arabic": "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي وَأَذْهِبْ غَيْظَ قَلْبِي وَأَجِرْنِي مِنَ الشَّيْطَانِ", "transliteration": "Allahumma-ghfir li dhanbi wa adhhib ghayza qalbi wa ajirni minash-shaytan", "translation": "O Allah, forgive my sin, remove the rage from my heart, and protect me from the devil.", "source": "Hisnul Muslim"},
        {"arabic": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ", "transliteration": "Allahumma inni as'alukal-'afwa wal-'afiyata fid-dunya wal-akhira", "translation": "O Allah, I ask You for pardon and well-being in this world and the Hereafter.", "source": "Abu Dawud & Ibn Majah"},
    ],
    "default": [
        {"arabic": "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", "transliteration": "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar", "translation": "Our Lord, give us good in this world and good in the Hereafter and protect us from the punishment of the Fire.", "source": "Quran 2:201"},
        {"arabic": "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", "transliteration": "Hasbunallahu wa ni'mal wakeel", "translation": "Allah is sufficient for us, and He is the best Disposer of affairs.", "source": "Quran 3:173"},
        {"arabic": "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", "transliteration": "Ala bidhikrillahi tatma'innul qulub", "translation": "Verily, in the remembrance of Allah do hearts find rest.", "source": "Quran 13:28"},
    ],
}

# ── Action Plans ──────────────────────────────────────────────────────────────

ACTION_PLANS = {
    "stressed": [
        "Make wudu right now — it is a physical act of purification that calms the heart",
        "Pray 2 voluntary rakats and pour out what you feel to Allah",
        "Recite 'HasbiyAllahu la ilaha illa Huwa' 7 times with full presence",
        "Write down the specific stressor — name it, then write 3 things still in your control",
        "Take a walk outside for 10 minutes and notice the sky, the trees — tafakkur (reflection)",
    ],
    "sad": [
        "Read Surah Ad-Duha (93) — it was revealed to comfort the Prophet ﷺ when he felt alone",
        "Reach out to one person who cares about you today",
        "Perform salah at its earliest time — do not delay it today",
        "Write 3 things you are grateful for, no matter how small",
        "Make the dua above after every obligatory prayer",
    ],
    "anxious": [
        "Recite the dua above 3 times with full meaning in your heart",
        "Write what specifically you are anxious about — often naming it reduces its power",
        "Pray Salat-ul-Istikhara if facing a decision",
        "Limit news and social media for 24 hours",
        "Sleep early after Isha — a rested mind fears less",
    ],
    "confused": [
        "Make Istikhara salah regarding your confusion — ask Allah for clarity",
        "Seek advice from a trusted Muslim you respect",
        "Read about the life of the Prophet ﷺ — clarity often comes through his example",
        "Write out both options you're weighing — sometimes seeing them on paper helps",
        "Be patient — clarity rarely comes instantly. Trust the process.",
    ],
    "lost": [
        "Return to daily salah if you've missed it — it is your anchor",
        "Read Surah Al-Fatiha slowly, reflecting on each verse — it is a cure",
        "Find one Islamic circle, class, or community to connect with",
        "Set one small spiritual goal for this week only",
        "Make the dua for guidance above morning and evening",
    ],
    "sinful": [
        "Make sincere tawbah right now — say Astaghfirullah 100 times",
        "Follow a sin immediately with a good deed — the Prophet ﷺ taught this",
        "Do not isolate — shaytan attacks most when we are alone and ashamed",
        "Delete or distance yourself from whatever led to the sin",
        "Increase voluntary worship — extra salah, Quran reading, sadaqah",
    ],
    "lonely": [
        "Message one Muslim friend or family member today",
        "Attend Friday Jumu'ah or a local Islamic event this week",
        "Remember — Allah says 'I am with My servant when he thinks of Me'",
        "Adopt a daily Quran reading habit — even 5 verses a day",
        "Make du'a specifically asking Allah to bless you with righteous company",
    ],
    "motivated": [
        "Set one concrete goal for this week with a specific deadline",
        "Begin your day with Fajr and morning adhkar — start with barakah",
        "Share your motivation — teach or inspire one person today",
        "Channel this energy into something lasting: learn a skill, give sadaqah, improve your salah",
        "Write your vision down — what do you want to achieve for dunya and akhirah?",
    ],
    "default": [
        "Perform your next obligatory salah with full presence",
        "Recite Ayat al-Kursi (2:255) for protection and peace",
        "Make du'a — speak to Allah as you would speak to the most caring being",
        "Do one act of sadaqah today, even a smile",
        "Read or listen to Quran for 10 minutes",
    ],
}

# ── Daily Practices ───────────────────────────────────────────────────────────

PRACTICES = {
    "stressed": [
        {"icon": "🌿", "title": "Morning Dhikr Shield", "detail": "Say 'La hawla wa la quwwata illa billah' 100× every morning. The Prophet ﷺ called it a treasure from Jannah that dissolves worry."},
        {"icon": "💧", "title": "Wudu When It Peaks", "detail": "The moment stress rises — make wudu. The water physically calms the nervous system and spiritually resets you. The Prophet ﷺ used this."},
        {"icon": "📓", "title": "Gratitude Before Sleep", "detail": "Write 3 blessings from today before closing your eyes — even tiny ones. This rewires your mind toward peace over time."},
    ],
    "sad": [
        {"icon": "📿", "title": "SubhanAllah 100×", "detail": "Recite 'SubhanAllahi wa bihamdihi' 100× daily. The Prophet ﷺ said it wipes sins like sea foam and lifts the heaviness of the heart."},
        {"icon": "☀️", "title": "10 Min of Sunlight Daily", "detail": "Step outside every single day — even briefly. Sunlight and fresh air are healing that Allah built into this world. Don't skip it."},
        {"icon": "🤝", "title": "Check on One Person", "detail": "Send a salaam to someone each day. Giving connection is the fastest way to receive it back."},
    ],
    "anxious": [
        {"icon": "🛡️", "title": "Hasbunallah Morning Habit", "detail": "Say 'Hasbunallahu wa ni'mal wakeel' 7× before leaving home. These were the words of the believers when armies gathered against them."},
        {"icon": "✍️", "title": "Worry Handover Journal", "detail": "Write every worry down — then next to each write: 'Ya Allah, I hand this to You.' Watch the weight lift off your chest."},
        {"icon": "📵", "title": "Phone Down 1 Hour Before Sleep", "detail": "Anxiety feeds on information. Replace the last hour before sleep with Quran or dhikr — protect your night mind."},
    ],
    "lonely": [
        {"icon": "🗣️", "title": "Talk to Allah Like He's There", "detail": "Because He is. Closer than your jugular vein (Quran 50:16). Start having real conversations with Him — not just formal duas."},
        {"icon": "🕌", "title": "One Masjid Visit Per Week", "detail": "Even 15 minutes sitting in the masjid after a prayer. The angels are there. The peace is there. Your people are there."},
        {"icon": "📞", "title": "Voice, Not Text", "detail": "Call someone you've been meaning to reconnect with — a voice heals loneliness faster than a message ever can."},
    ],
    "confused": [
        {"icon": "🙏", "title": "Pray Istikhara for Every Big Decision", "detail": "Two rak'ahs, then the dua, then move — and watch which doors Allah opens and which He closes. This is your GPS from Allah."},
        {"icon": "📖", "title": "One Page of Quran with Meaning Daily", "detail": "Clarity comes through His words when the mind is too noisy to think straight. One page. With tafsir. Every day."},
        {"icon": "👤", "title": "Seek One Trusted Mentor", "detail": "Find one person of knowledge or wisdom you respect and bring your confusion to them. The companions always had each other."},
    ],
    "sinful": [
        {"icon": "🔁", "title": "Istighfar 100× Daily", "detail": "'Astaghfirullah' — 100 times every morning. The Prophet ﷺ did this himself. It clears spiritual weight and opens provision."},
        {"icon": "✨", "title": "One Good Deed Daily", "detail": "Even a smile, holding a door, giving sadaqah. Good deeds erase bad ones (Quran 11:114). Start small. Start today."},
        {"icon": "🚫", "title": "Remove One Source of Sin", "detail": "This week, delete, block, or remove one thing from your environment that pulls you toward sin. Environment beats willpower."},
    ],
    "heartbroken": [
        {"icon": "📿", "title": "Tasbih After Every Prayer", "detail": "'SubhanAllah' 33×, 'Alhamdulillah' 33×, 'Allahu Akbar' 34× after every salah. It fills the heart with something greater than loss."},
        {"icon": "💬", "title": "Let Yourself Grieve to Allah", "detail": "Don't suppress it. Cry in sujood. Write it out. Talk to Him. Suppressed grief festers — expressed grief heals."},
        {"icon": "🌱", "title": "Weekly Beauty List", "detail": "Write 3 things that are still good, still present, still working. Train your eyes to see what remains when something has gone."},
    ],
    "depressed": [
        {"icon": "🕋", "title": "Pray Even When It Feels Empty", "detail": "Pray every salah even when it feels mechanical. The movement, the words, the surrender — they heal even before you feel them healing."},
        {"icon": "🌤️", "title": "Open a Window. Go Outside.", "detail": "Every single day. Non-negotiable. Light and air are healing Allah placed around you for free. Use them."},
        {"icon": "💛", "title": "Tell One Person the Truth", "detail": "Depression lies and isolates. Tell one trusted person how you're really feeling. You don't have to carry this alone."},
    ],
    "lost": [
        {"icon": "🙏", "title": "Start With One Prayer", "detail": "If you've drifted from salah, return with just one. One fajr. One dhuhr. One is everything when before there was nothing."},
        {"icon": "📖", "title": "10 Min of Seerah Daily", "detail": "Read the life of the Prophet ﷺ every morning. Every lost soul finds direction through his example — it never fails."},
        {"icon": "🔄", "title": "Istikhara Before Every Decision", "detail": "Two rak'ahs and ask Allah to show you the way. Then take a step and watch what opens. Guidance comes through movement."},
    ],
    "grateful": [
        {"icon": "📝", "title": "Name One Hidden Blessing Daily", "detail": "Something you usually take for granted — water, your eyes, a safe home. Write it. Feel it. Say 'Alhamdulillah' and mean it."},
        {"icon": "💰", "title": "Weekly Sadaqah Habit", "detail": "Give something every single week — any amount. Giving connects you to gratitude faster than anything else. And it never decreases wealth."},
        {"icon": "📿", "title": "Alhamdulillah 33× After Every Prayer", "detail": "Say it and pause to feel what you have as you count. Gratitude is not a feeling — it is a practice that grows the feeling."},
    ],
    "motivated": [
        {"icon": "🎯", "title": "Declare Your Niyyah Out Loud", "detail": "Every morning, say what you're doing and why — for Allah's sake. Niyyah transforms ordinary work into worship and multiplies reward."},
        {"icon": "📅", "title": "Friday as Your Weekly Review", "detail": "Every Jumu'ah, review your 7-day progress and reset your goal for the next week. Use the blessed day as your anchor."},
        {"icon": "🤝", "title": "Find One Accountability Partner", "detail": "Text them weekly. The companions had each other for exactly this reason. Accountability is sunnah."},
    ],
    "financial": [
        {"icon": "💫", "title": "Sadaqah Every Week", "detail": "Even a small amount — every single week. The Prophet ﷺ said sadaqah does not decrease wealth. It invites barakah."},
        {"icon": "🔁", "title": "Istighfar for Provision", "detail": "The Prophet ﷺ said: whoever makes istighfar regularly, Allah will make a way out of every hardship and provide from unexpected sources."},
        {"icon": "📊", "title": "Write a Halal Budget", "detail": "List income and basic expenses. Barakah requires us to steward what we have. You cannot manage what you haven't named."},
    ],
    "angry": [
        {"icon": "💧", "title": "Wudu When Anger Rises", "detail": "The Prophet ﷺ said anger is fire — water extinguishes fire. Make wudu the moment you feel it rising. It works physically and spiritually."},
        {"icon": "⏸️", "title": "The 24-Hour Rule", "detail": "Before responding to what angered you — wait 24 hours. What you wanted to say will almost always change. Act from wisdom, not heat."},
        {"icon": "🤲", "title": "A'udhu Billah Out Loud", "detail": "Say 'A'udhu billahi minash-shaytanir-rajim' the moment you feel anger. This was the direct prescription of the Prophet ﷺ."},
    ],
    "default": [
        {"icon": "🕌", "title": "5 Prayers on Time", "detail": "Just for this week — pray all 5 on time. Not perfectly. Just on time. This is the anchor everything else builds on."},
        {"icon": "📿", "title": "Bismillah Before Everything", "detail": "Before eating, walking, working, speaking. It makes the mundane sacred and invites barakah into ordinary moments."},
        {"icon": "📖", "title": "One Verse with Meaning Daily", "detail": "Just one verse of Quran, with its meaning, every day. Let Allah speak to you directly — even in one sentence."},
    ],
}

# ── Day Plans ─────────────────────────────────────────────────────────────────

DAY_PLANS = {
    "stressed": {
        "title": "Your Calm Day Blueprint",
        "morning": ["Wake 15 min before Fajr — sit in the quiet darkness before the adhan", "After Fajr: write the ONE thing that matters most today. Just one.", "Say 'Allahumma la sahla...' before leaving the prayer mat"],
        "afternoon": ["Pray Dhuhr on time — use it as your hard midday reset, not something to catch up later", "Take a 10-min walk outside, phone in pocket. Just breathe.", "When stress peaks: 'La hawla wa la quwwata illa billah' 10× then continue"],
        "evening": ["Pray Asr the moment time enters — make it your victory flag for the day", "One small act of kindness before Maghrib — even a check-in text to someone", "After Maghrib: 20 minutes of no screens — just exist, rest, breathe"],
        "night": ["After Isha: Ayat al-Kursi + last 2 verses of Surah Baqarah", "Write one thing that went right today — even if it's just 'I made it through'", "Phone silent by 10pm. Sleep is ibadah — protect it."],
    },
    "sad": {
        "title": "Your Healing Day Plan",
        "morning": ["Pray Fajr and sit with Allah for 5 min after — don't rush away", "Step outside for 10 min of sunlight. This is not optional — it is medicine.", "Write one small thing you can look forward to today, even a cup of tea"],
        "afternoon": ["Pray Dhuhr and after it, make du'a in your own words — tell Him exactly how you feel", "Do something with your hands — cook, clean, organize. Movement breaks the heaviness.", "Text or call one person to say salaam — giving connection brings it back"],
        "evening": ["After Asr: read a few Quran verses with meaning — let His words land", "Eat something warm. Nourishing your body is caring for Allah's amanah.", "Watch or read something uplifting before Maghrib — protect what enters your mind"],
        "night": ["After Isha: SubhanAllah 33×, Alhamdulillah 33×, Allahu Akbar 34× — fill your heart", "Write 3 things that still exist in your life — people, blessings, small good things", "Sleep before midnight. Allah restores the heart in sleep — let Him."],
    },
    "anxious": {
        "title": "Your Peace Day Plan",
        "morning": ["Pray Fajr then du'a: 'Allahumma inni as'aluka al-'afwa wal-'afiyah' — ask for wellbeing", "Before checking your phone: 10 min of quiet — protect your morning mind", "Write your top 3 priorities for today only. Everything else is secondary."],
        "afternoon": ["When anxiety spikes: make wudu, pray 2 rak'ahs nawafil — return to your anchor", "Eat lunch slowly and away from screens — presence reduces the scattered feeling", "Pray Dhuhr on time and stay on the mat for 2 extra minutes of stillness"],
        "evening": ["Take a walk after Asr — moving your body moves anxious energy out", "Call someone you trust — anxiety loves isolation. Break it.", "Write tomorrow's top 3 priorities tonight — planning reduces morning anxiety"],
        "night": ["After Isha: read Surah Al-Mulk — the Prophet ﷺ never slept without it", "Write down everything worrying you — then write: 'Ya Allah, I hand this to You'", "Sleep by 10:30pm. An anxious mind needs 7-8 hours. Rest is healing."],
    },
    "lonely": {
        "title": "Your Connection Day Plan",
        "morning": ["After Fajr: talk to Allah for 5 min in your own words — first conversation of the day", "Text one person salaam before you check social media — give before you consume", "Set one intention to connect with a human being today — call, visit, voice note"],
        "afternoon": ["Pray Dhuhr in the masjid if possible — even once a week, start today", "During your break: call someone you've been meaning to call. Voice heals faster than text.", "Do something in public — a café, a park. Just be near people."],
        "evening": ["After Asr: visit someone, or be somewhere other than your room", "After Maghrib: listen to a scholar or halaqah you love — let a good voice fill the space", "Cook a proper meal for yourself. Loneliness includes neglecting your own care."],
        "night": ["After Isha: make du'a for every person you love and miss — it connects hearts across distance", "Write one thing that makes you someone worth being around — rebuild that relationship with yourself", "Before sleeping: 'Ya Allah, You are with me. You are enough.' Say it until you believe it."],
    },
    "sinful": {
        "title": "Your Fresh Start Day Plan",
        "morning": ["Pray Fajr — this single act of returning is your tawbah in action", "After Fajr: istighfar 100×. Let the morning be a clean slate.", "Write one habit you want to replace and one Islamic habit to replace it with"],
        "afternoon": ["Pray Dhuhr on time — every prayer is a renewal. You are not your past.", "Do one good deed before Asr — sadaqah, help someone, share something beneficial", "When temptation hits: change location immediately. Environment is everything."],
        "evening": ["Pray Asr + Maghrib back to back if you can — build the salah muscle", "After Maghrib: read about a companion who made tawbah — Umar, Ka'b, the man of 100. You are not alone.", "Remove one thing from your phone or environment tonight that pulls you toward sin"],
        "night": ["Pray Isha then sit in quiet. Ask: 'What did I do today that I'm proud of?'", "Make a sincere tawbah for today's mistakes — then let them go. Tomorrow is new.", "Sleep with the intention of being better tomorrow. Niyyah matters even in sleep."],
    },
    "heartbroken": {
        "title": "Your Mending Day Plan",
        "morning": ["Pray Fajr — let the first light of day be between you and Allah alone", "After Fajr: cry if you need to. Sujood is the best place for it.", "Write one thing you're grateful still exists in your life"],
        "afternoon": ["Pray Dhuhr and make du'a: 'Allahumma ajurni fi musibati wa akhlif li khayran minha'", "Do something physical — walk, clean, cook. The body needs to move through grief.", "Call someone who knew you before this heartbreak — let them remind you who you are"],
        "evening": ["Pray Asr and stay in the prayer position a little longer", "Read about Prophet Yaqub (AS) — a man who grieved for decades and still said 'do not despair'", "Write a letter to your future self — what do you want to feel in one year?"],
        "night": ["After Isha: tasbih 33/33/34 — fill the space where the pain lives", "Write 3 things that are still intact — faith, health, something. Name them.", "Before sleeping: 'Allah chose this for me. And He has never chosen wrong.' Say it."],
    },
    "depressed": {
        "title": "Your One Step at a Time Plan",
        "morning": ["Pray Fajr — even lying down if you must. Allah accepts what you give.", "Open a curtain. Let light in. Then step outside for 5 minutes minimum.", "Write one tiny thing you will do today. Just one. That is enough."],
        "afternoon": ["Pray Dhuhr on time — the structure of salah is therapy when everything feels structureless", "Eat something — even small. Your body is an amanah and it needs fuel.", "Text one person — even just 'how are you?' Getting outside yourself helps."],
        "evening": ["Pray Asr. When it feels pointless — pray anyway. The action heals before the feeling follows.", "Do one thing that used to bring you joy — even a small version of it", "After Maghrib: sit quietly and read Surah Ad-Duha (93). It was written for this feeling."],
        "night": ["After Isha: 'Ya Hayyu Ya Qayyum, bi rahmatika astaghith' — say it slowly, repeatedly", "You survived today. Write it: 'I made it through today.' That is enough.", "Sleep as early as you can. Tomorrow begins again. Allah's mercy is new every morning."],
    },
    "lost": {
        "title": "Your Path-Finding Day Plan",
        "morning": ["Pray Fajr — even if returning after time away. The door is always open.", "After Fajr: read 10 min of seerah (Prophet's ﷺ life). Direction comes through his example.", "Write one question you have for Allah and bring it to Him in du'a today"],
        "afternoon": ["Pray Dhuhr. Every prayer is a compass point — it always faces Makkah, even when you're lost.", "Reach out to one person of knowledge or wisdom with your question", "Walk somewhere new today — sometimes lostness needs movement to find its way"],
        "evening": ["Pray Asr on time — use consistency to build the anchor when everything feels uncertain", "Write what you DO know to be true — about yourself, about Allah, about what you want", "After Maghrib: read Surah Al-Fatiha slowly with its meaning — it is the prayer for guidance"],
        "night": ["After Isha: 'Allahumma alhimni rushdi wa a'idhni min sharri nafsi' — ask for guidance directly", "Write one step — just one — you could take tomorrow toward what feels right", "Before sleeping: 'Ya Allah, You are Al-Hadi — the Guide. Guide me.'"],
    },
    "grateful": {
        "title": "Your Gratitude Amplifier Plan",
        "morning": ["After Fajr: name 3 specific blessings out loud — not general, specific. 'My working eyes. My warm bed. That I woke up.'", "Write one person you're grateful for and why — consider telling them", "Start the day with 'Alhamdulillah' 33× — set the frequency for the whole day"],
        "afternoon": ["Pray Dhuhr and add: thank Allah for one answered prayer you sometimes forget", "Do one act of generosity — sadaqah, kind words, sharing food. Gratitude in action multiplies.", "Eat slowly. Taste your food. Thank Allah mid-meal for it."],
        "evening": ["After Asr: take a walk and notice creation — sky, trees, air. Tafakkur is ibadah.", "Share something good with someone today — a lesson, a blessing, an uplifting message", "After Maghrib: write your 'blessing of the day' — the most specific good thing that happened"],
        "night": ["After Isha: review your day and find Allah's hand in it — where did He ease something?", "Write the one thing you're most grateful for today. Just one. Feel it.", "Sleep saying 'Alhamdulillah' — end as you began."],
    },
    "motivated": {
        "title": "Your High-Achiever Believer Plan",
        "morning": ["Wake for Fajr and state your niyyah out loud: 'Today I will _____ for the sake of Allah'", "After Fajr: review your main goal and write the one action that would move it most today", "Du'a: 'Allahumma la takilni ila nafsi tarfata aynin' — ask Allah to be your partner in this"],
        "afternoon": ["Pray Dhuhr on time — high achievers in Islam protect their salah above everything", "Do your hardest task of the day between Fajr and Dhuhr when energy peaks", "Eat light and avoid long midday rest — the companions worked through the day"],
        "evening": ["Pray Asr — make it your progress review point. Did today's action move the needle?", "Do something for someone else before Maghrib — barakah in your work comes through giving", "After Maghrib: plan tomorrow. Clear intention the night before unlocks morning action."],
        "night": ["After Isha: review what you're grateful for and what you'll do differently tomorrow", "Read about one companion who achieved great things for Allah — let it fuel your drive", "Sleep early. Fajr in the dark requires sleep in the light. Discipline is 24 hours."],
    },
    "financial": {
        "title": "Your Barakah Day Plan",
        "morning": ["Pray Fajr — provision is distributed after Fajr. Be awake to receive your share.", "After Fajr: 'Allahumma-kfini bihalaliha an haramiha wa aghnini bifadlika amman siwak' — the rizq dua", "Write today's one financial action — one call to make, one bill to review, one application to send"],
        "afternoon": ["Pray Dhuhr on time — never delay salah for work. The provision comes from Allah, not from being at the desk.", "Eat simply today — barakah comes with moderation. Avoid overspending even on food.", "Do one halal task that moves your financial situation — even 30 min of focused work"],
        "evening": ["Pray Asr and after it: istighfar 70× — the Prophet ﷺ said this opens provision", "Give something in sadaqah tonight — even small. This is an investment with Allah.", "After Maghrib: review your simple budget. Name what you have before asking for more."],
        "night": ["After Isha: 'Allahumma barik lana fima razaqtana' — ask for barakah in what you have", "Write one thing Allah has already provided that you sometimes forget to count", "Sleep trusting: your rizq is written and it will reach you. Rest in that."],
    },
    "angry": {
        "title": "Your Cooling Down Day Plan",
        "morning": ["Pray Fajr — begin the day in submission, not reaction. Set the tone.", "After Fajr: make du'a for whoever angered you — it softens your heart faster than anything", "Write what you're actually angry about — sometimes naming it reveals it's fear or hurt underneath"],
        "afternoon": ["Pray Dhuhr on time — the structure of salah interrupts the cycle of rumination", "If you need to address the issue — do it after Dhuhr, not before. Never respond while still hot.", "When anger returns: wudu immediately. Change physical position. Say A'udhu billah."],
        "evening": ["Pray Asr — use it as your emotional check-in point. How do you feel now vs. this morning?", "Do something physical before Maghrib — walk, exercise. Anger is energy — move it through your body", "After Maghrib: call or message someone who brings you peace. Let the anger settle."],
        "night": ["After Isha: forgive — internally, in your heart — for your own sake. It lifts the weight off you, not them.", "Write what you want your response to this situation to be when you're calm. Sleep on it.", "Before sleeping: 'Allahumma-ghfir li dhanbi wa adhhib ghayza qalbi.' Ask Allah to remove it."],
    },
    "default": {
        "title": "Your Connected Day Plan",
        "morning": ["Pray Fajr on time — this single habit anchors everything else in the day", "After Fajr: 5 min of quiet — no phone. Just sit with Allah and breathe.", "Write one intention for today — what do you want to feel by tonight?"],
        "afternoon": ["Pray Dhuhr on time — don't let the day push salah to the edges", "Take 10 minutes outside — walk, sit, observe. Tafakkur (reflection) is ibadah.", "Do one act of service for someone — even small. Generosity resets the heart."],
        "evening": ["Pray Asr and Maghrib on time back to back — protect the evening prayers", "After Maghrib: read 1 page of Quran with meaning. Let Allah speak today.", "Limit screens after 8pm — give your mind space to settle"],
        "night": ["After Isha: Ayat al-Kursi + the last 2 verses of Baqarah before sleep", "Write 3 things you're grateful for from today", "Sleep before midnight. Tomorrow is a gift — be ready to receive it."],
    },
}

# ── Goals ─────────────────────────────────────────────────────────────────────

GOALS = {
    "stressed": [
        {"emoji": "🎯", "title": "The 7-Day Stress Replace Challenge", "duration": "7 days", "description": "Every time stress hits this week — instead of voicing the worry — say 'La hawla wa la quwwata illa billah' 3× out loud. Track every time you do it. By day 7, notice what changed in how the stress lands."},
        {"emoji": "🌅", "title": "5-Day Fajr Sit Challenge", "duration": "5 days", "description": "For 5 days: after Fajr, sit for exactly 5 minutes without your phone. No input, no scrolling — just you and Allah in the quiet. That's it. Five days."},
    ],
    "sad": [
        {"emoji": "🌱", "title": "The 7-Day Sunlight Commitment", "duration": "7 days", "description": "Every single day this week — step outside for 10 minutes. No earphones, no phone. Just sunlight and air. Write one word about how you feel before and after each day."},
        {"emoji": "💌", "title": "Connect One Person a Day", "duration": "7 days", "description": "Send one genuine message to someone you love — every day for a week. It can be short. 'I was thinking of you.' See what comes back."},
    ],
    "anxious": [
        {"emoji": "📓", "title": "The Worry Handover Journal", "duration": "7 days", "description": "Every evening this week: write your 3 biggest worries. Next to each one, write: 'Ya Allah, this is Yours now.' Close the journal. Do not reopen it until the next evening."},
        {"emoji": "🛡️", "title": "Phone-Free Morning Challenge", "duration": "5 days", "description": "For 5 days: no phone for the first 30 minutes after waking. Pray Fajr, drink water, breathe. See how different the day starts when anxiety isn't the first input."},
    ],
    "lonely": [
        {"emoji": "🕌", "title": "Masjid Once a Week for 4 Weeks", "duration": "4 weeks", "description": "Every week for a month: go to the masjid and stay for at least 15 minutes after one prayer. Just sit. You'll start recognizing faces. Faces become names. Names become community."},
        {"emoji": "📞", "title": "The Weekly Real Call", "duration": "4 weeks", "description": "Every week: call one person you've been meaning to reconnect with. Voice, not text. One call a week for a month. You'll be amazed what reconnects."},
    ],
    "confused": [
        {"emoji": "🙏", "title": "Istikhara for Every Big Decision", "duration": "Ongoing", "description": "For the next month: before every significant decision, pray 2 rak'ahs of Istikhara and make the du'a sincerely. Then move. Watch which doors open and which close. Let Allah steer."},
        {"emoji": "📖", "title": "One Page Quran + Tafsir Daily", "duration": "30 days", "description": "30 days, one page of Quran with its meaning each morning. By the end, you'll have covered significant portions of the Book — and Allah's words have a way of answering the very questions you're sitting with."},
    ],
    "sinful": [
        {"emoji": "✨", "title": "21-Day Good Deed Streak", "duration": "21 days", "description": "Every single day for 21 days: do one intentional good deed. Track it. It doesn't have to be big — a smile, sadaqah, a kind word. By day 21, you'll have built a habit that replaces what you're trying to leave."},
        {"emoji": "🔁", "title": "The 100-Day Istighfar Challenge", "duration": "100 days", "description": "Say 'Astaghfirullah' 100× every morning for 100 days. The Prophet ﷺ did this himself. Many who try this report a shift in provision, relationships, and inner peace after the first 30 days."},
    ],
    "heartbroken": [
        {"emoji": "✍️", "title": "Write to Future You", "duration": "1 year checkpoint", "description": "Write a letter to yourself one year from now. Describe how you hope to feel, what you want to have healed, what you want to be grateful for. Seal it. Open it in 12 months. You'll be surprised."},
        {"emoji": "📿", "title": "40-Day Tasbih After Every Prayer", "duration": "40 days", "description": "After every salah for 40 days: SubhanAllah 33×, Alhamdulillah 33×, Allahu Akbar 34×. The Prophet ﷺ said whoever does this consistently will never be disappointed. 40 days — no exceptions."},
    ],
    "depressed": [
        {"emoji": "🌤️", "title": "The Outdoor Every Day Promise", "duration": "30 days", "description": "For 30 days: go outside every single day. Even 5 minutes. Even just to stand at the door. Non-negotiable. Track it. Sunlight, movement, and air are healing Allah built around you."},
        {"emoji": "🕋", "title": "One Prayer at a Time Return", "duration": "7 days", "description": "This week: commit to just one specific prayer every day on time. Just one — whichever feels most manageable. Build from one. The salah will carry you before you can carry yourself."},
    ],
    "lost": [
        {"emoji": "📖", "title": "Seerah in 30 Days", "duration": "30 days", "description": "Read 10 minutes of the Prophet's ﷺ biography every morning for 30 days. Every lost soul who has ever done this has found direction through his example. It's been proven across 1400 years."},
        {"emoji": "🧭", "title": "One Decision Using Istikhara", "duration": "This week", "description": "Take the one thing you're most confused about and pray Istikhara about it this week. Then make a decision and move. Watch what happens. Direction comes through movement, not waiting."},
    ],
    "grateful": [
        {"emoji": "📓", "title": "30-Day Specific Gratitude Journal", "duration": "30 days", "description": "Every night for 30 days: write one specific blessing — not generic ('health') but specific ('that my knees still work and I can walk to the masjid'). By day 30, you'll see Allah's mercy in places you never looked."},
        {"emoji": "💛", "title": "Tell Someone You're Grateful for Them", "duration": "This week", "description": "Think of 3 people you're genuinely grateful for. This week, tell each of them — specifically why. Not a vague 'you're great' but the actual reason. Watch what it does to both of you."},
    ],
    "motivated": [
        {"emoji": "🏆", "title": "90-Day Goal Sprint", "duration": "90 days", "description": "Write your most important goal. Break it into 12 weekly milestones. Every Friday: review and reset. In 90 days, you'll have done more than most people do in a year — with Allah's barakah in every step."},
        {"emoji": "🌙", "title": "Fajr for 30 Days Straight", "duration": "30 days", "description": "The most successful companions woke before Fajr. Commit to 30 days of Fajr on time — no exceptions. Track it. By day 30, your productivity and sense of purpose will be unrecognisable."},
    ],
    "financial": [
        {"emoji": "💰", "title": "The Sadaqah Streak", "duration": "30 days", "description": "Give sadaqah every single day for 30 days — even 1 unit of whatever currency you have. The Prophet ﷺ promised it does not decrease wealth. Test this promise for 30 days and keep a record of what changes."},
        {"emoji": "📊", "title": "Build Your Halal Budget", "duration": "This week", "description": "This week: write down every source of income and every expense. Just naming them is step one. Then identify one expense to reduce and one area where you can increase barakah (sadaqah, halal income)."},
    ],
    "angry": [
        {"emoji": "💧", "title": "The Wudu Response Challenge", "duration": "7 days", "description": "For 7 days: every single time you feel anger rising — make wudu before responding to anything. Even if it's inconvenient. By day 7, notice how much has dissolved in the water that felt unresolvable in heat."},
        {"emoji": "🤲", "title": "Du'a for the Person Who Angered You", "duration": "7 days", "description": "Every morning for 7 days: make du'a for the specific person or situation that caused your anger. Ask Allah to bless them. It sounds impossible — but it softens the heart faster than anything else. Try it."},
    ],
    "default": [
        {"emoji": "🌙", "title": "Fajr for 7 Days", "duration": "7 days", "description": "One week of Fajr on time. Set one alarm, place your phone across the room, make wudu when it goes off. Seven days. Notice how the day feels different when it begins with Allah."},
        {"emoji": "📿", "title": "The Morning Dhikr Habit", "duration": "21 days", "description": "Every morning after Fajr: SubhanAllah 33×, Alhamdulillah 33×, Allahu Akbar 34×. 21 days to build the habit. Many who do this report a shift in mood and outlook within the first week."},
    ],
}

# ── Helpers ───────────────────────────────────────────────────────────────────

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def row_to_dict(row):
    d = dict(row)
    d["tags"] = [t.strip() for t in d["tags"].split(",")] if d.get("tags") else []
    d["emotion_list"] = [e.strip() for e in d["emotion"].split(",")] if d.get("emotion") else []
    d["reference"] = f"Qur'an {d['surah_number']}:{d['ayah_number']}"
    d["audio_url"] = verse_audio_url(d["surah_number"], d["ayah_number"])
    return d


def normalize_mood(mood: str) -> str:
    mood = mood.lower().strip()
    for key in MOOD_MAP:
        if key in mood or mood in key:
            return key
    return "default"


def get_content_for_mood(mood: str):
    key = normalize_mood(mood)
    hadith = random.choice(HADITHS.get(key, HADITHS["default"]))
    story = random.choice(STORIES.get(key, STORIES["default"]))
    dua = random.choice(DUAS.get(key, DUAS["default"]))
    actions = ACTION_PLANS.get(key, ACTION_PLANS["default"])
    return hadith, story, dua, actions


# ── Quran routes (existing) ───────────────────────────────────────────────────

# ── Auth endpoints ────────────────────────────────────────────────────────────

@app.post("/auth/register", response_model=TokenResponse, status_code=201)
@limiter.limit("5/minute")
def register(request: Request, body: RegisterRequest):
    email = body.email.lower().strip()
    _validate_password_strength(body.password)
    if email in USERS_BY_EMAIL:
        raise HTTPException(409, "Email already registered")
    user_id = str(uuid.uuid4())
    hashed = _hash_password(body.password)
    USERS[user_id] = {
        "user_id": user_id,
        "email": email,
        "hashed_password": hashed,
        "role": Role.USER,
        "created_at": time.time(),
        "is_active": True,
        "mfa_enabled": False,
        "mfa_secret": None,
    }
    USERS_BY_EMAIL[email] = user_id
    logger.info("register | user=%s email=%s", user_id, email)
    return TokenResponse(
        access_token=_create_access_token(user_id, Role.USER),
        refresh_token=_create_refresh_token(user_id),
        role=Role.USER,
        mfa_enabled=False,
    )


@app.post("/auth/login", response_model=TokenResponse)
@limiter.limit("10/minute")
def login(request: Request, body: LoginRequest):
    email = body.email.lower().strip()
    _check_lockout(email)

    user_id = USERS_BY_EMAIL.get(email)
    user = USERS.get(user_id) if user_id else None
    dummy_hash = "$2b$12$KIXiIUDlSFFgPNKa2RO4rucIKJUOPqaJ3gWxdCNzC6U2PQ5OFPaRm"
    valid = _verify_password(body.password, user["hashed_password"] if user else dummy_hash)

    if not user or not valid or not user.get("is_active"):
        _record_login_failure(email)
        logger.warning("login_fail | email=%s", email)
        raise HTTPException(401, "Invalid credentials")

    # MFA check — required if enabled
    if user.get("mfa_enabled"):
        if not body.totp_code:
            raise HTTPException(401, "MFA code required")
        totp = pyotp.TOTP(user["mfa_secret"])
        if not totp.verify(body.totp_code, valid_window=1):
            _record_login_failure(email)
            logger.warning("mfa_fail | user=%s", user_id)
            raise HTTPException(401, "Invalid MFA code")

    _reset_login_attempts(email)
    logger.info("login | user=%s role=%s mfa=%s", user_id, user["role"], user.get("mfa_enabled"))
    return TokenResponse(
        access_token=_create_access_token(user_id, user["role"]),
        refresh_token=_create_refresh_token(user_id),
        role=user["role"],
        mfa_enabled=user.get("mfa_enabled", False),
    )


@app.post("/auth/refresh", response_model=TokenResponse)
@limiter.limit("20/minute")
def refresh_token(request: Request, body: RefreshRequest):
    payload = _decode_token(body.refresh_token)
    if payload.get("type") != "refresh":
        raise HTTPException(401, "Invalid token type")
    user_id = payload.get("sub")
    user = USERS.get(user_id)
    if not user or not user.get("is_active"):
        raise HTTPException(401, "User not found or deactivated")
    exp = payload.get("exp", time.time() + REVOKED_TOKEN_TTL)
    _revoke_token(payload["jti"], exp)
    logger.info("token_refresh | user=%s", user_id)
    return TokenResponse(
        access_token=_create_access_token(user_id, user["role"]),
        refresh_token=_create_refresh_token(user_id),
        role=user["role"],
        mfa_enabled=user.get("mfa_enabled", False),
    )


@app.post("/auth/logout", status_code=204)
def logout(credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme)):
    if credentials:
        try:
            payload = _decode_token(credentials.credentials)
            exp = payload.get("exp", time.time() + REVOKED_TOKEN_TTL)
            _revoke_token(payload["jti"], exp)
            logger.info("logout | user=%s", payload.get("sub"))
        except HTTPException:
            pass


# ── MFA endpoints ─────────────────────────────────────────────────────────────

@app.post("/auth/mfa/setup", response_model=MFASetupResponse)
@limiter.limit("5/minute")
def mfa_setup(request: Request, user: dict = Depends(require_user)):
    if user.get("mfa_enabled"):
        raise HTTPException(400, "MFA is already enabled")
    secret = pyotp.random_base32()
    USERS[user["user_id"]]["mfa_secret"] = secret
    totp = pyotp.TOTP(secret)
    uri = totp.provisioning_uri(name=user["email"], issuer_name="Hidayah AI")
    logger.info("mfa_setup | user=%s", user["user_id"])
    return MFASetupResponse(
        secret=secret,
        otpauth_uri=uri,
        message="Scan the QR code with your authenticator app, then verify with /auth/mfa/verify to activate MFA.",
    )


@app.post("/auth/mfa/verify", status_code=200)
@limiter.limit("5/minute")
def mfa_verify(request: Request, body: MFAVerifyRequest, user: dict = Depends(require_user)):
    secret = USERS[user["user_id"]].get("mfa_secret")
    if not secret:
        raise HTTPException(400, "Run /auth/mfa/setup first")
    if user.get("mfa_enabled"):
        raise HTTPException(400, "MFA is already active")
    totp = pyotp.TOTP(secret)
    if not totp.verify(body.totp_code, valid_window=1):
        logger.warning("mfa_verify_fail | user=%s", user["user_id"])
        raise HTTPException(400, "Invalid TOTP code")
    USERS[user["user_id"]]["mfa_enabled"] = True
    logger.info("mfa_enabled | user=%s", user["user_id"])
    return {"message": "MFA enabled successfully. Future logins will require your authenticator app."}


@app.post("/auth/mfa/disable", status_code=200)
@limiter.limit("5/minute")
def mfa_disable(request: Request, body: MFAVerifyRequest, user: dict = Depends(require_user)):
    if not user.get("mfa_enabled"):
        raise HTTPException(400, "MFA is not enabled")
    totp = pyotp.TOTP(user["mfa_secret"])
    if not totp.verify(body.totp_code, valid_window=1):
        raise HTTPException(400, "Invalid TOTP code")
    USERS[user["user_id"]]["mfa_enabled"] = False
    USERS[user["user_id"]]["mfa_secret"] = None
    logger.info("mfa_disabled | user=%s", user["user_id"])
    return {"message": "MFA disabled."}


# ── Public endpoints ──────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"app": "Hidayah AI", "status": "running", "version": "2.0.0"}


@app.get("/stats")
def get_stats(user: dict = Depends(require_admin)):
    conn = get_db()
    total = conn.execute("SELECT COUNT(*) FROM verses").fetchone()[0]
    surahs = conn.execute("SELECT COUNT(DISTINCT surah_number) FROM verses").fetchone()[0]
    emotions = conn.execute("SELECT COUNT(DISTINCT emotion) FROM verse_emotions").fetchone()[0]
    conn.close()
    return {
        "total_verses": total,
        "total_surahs": surahs,
        "total_emotions": emotions,
        "mood_mappings": list(MOOD_MAP.keys()),
        "active_sessions": len(SESSIONS),
        "registered_users": len(USERS),
    }


@app.get("/emotions")
@limiter.limit("60/minute")
def list_emotions(request: Request):
    conn = get_db()
    rows = conn.execute(
        "SELECT emotion, COUNT(*) as count FROM verse_emotions GROUP BY emotion ORDER BY count DESC"
    ).fetchall()
    conn.close()
    return {"emotions": [{"emotion": r["emotion"], "count": r["count"]} for r in rows]}


@app.get("/verse/by-emotion")
@limiter.limit("60/minute")
def get_verse_by_emotion(
    request: Request,
    emotion: str = Query(...),
    count: int = Query(1, ge=1, le=10),
    random_pick: bool = Query(True),
):
    conn = get_db()
    rows = conn.execute(
        "SELECT v.* FROM verses v JOIN verse_emotions ve ON v.id = ve.id WHERE ve.emotion = ? COLLATE NOCASE",
        (emotion,),
    ).fetchall()
    conn.close()
    if not rows:
        raise HTTPException(404, f"No verses found for emotion: {emotion}")
    results = [row_to_dict(r) for r in rows]
    if random_pick:
        random.shuffle(results)
    return {"emotion": emotion, "total": len(results), "verses": results[:count]}


@app.get("/verse/curated")
@limiter.limit("60/minute")
def get_curated_verse(request: Request, mood: str = Query("default")):
    """Return a hand-picked, contextually relevant verse for this mood."""
    key = normalize_mood(mood)
    pool = CURATED_VERSES.get(key) or CURATED_VERSES.get("default", [])
    verse = random.choice(pool) if pool else None
    if not verse:
        raise HTTPException(404, f"No curated verse for mood: {mood}")
    return {"mood": mood, "verse": verse}


@app.get("/verse/by-mood")
@limiter.limit("60/minute")
def get_verse_by_mood(
    request: Request,
    mood: str = Query(...),
    count: int = Query(3, ge=1, le=10),
):
    mood_lower = mood.lower()
    emotions = MOOD_MAP.get(mood_lower)
    if not emotions:
        for key in MOOD_MAP:
            if key in mood_lower or mood_lower in key:
                emotions = MOOD_MAP[key]
                break
    if not emotions:
        emotions = ["Hope", "Comfort", "Guidance"]

    conn = get_db()
    results = []
    for emotion in emotions:
        rows = conn.execute(
            "SELECT v.* FROM verses v JOIN verse_emotions ve ON v.id = ve.id WHERE ve.emotion = ? COLLATE NOCASE",
            (emotion,),
        ).fetchall()
        if rows:
            picked = random.choice(rows)
            results.append({**row_to_dict(picked), "matched_emotion": emotion})
        if len(results) >= count:
            break
    conn.close()
    return {"mood": mood, "mapped_emotions": emotions, "verses": results}


@app.get("/verse/random")
@limiter.limit("60/minute")
def get_random_verse(request: Request):
    conn = get_db()
    row = conn.execute("SELECT * FROM verses ORDER BY RANDOM() LIMIT 1").fetchone()
    conn.close()
    return row_to_dict(row)


@app.get("/verse/{surah}/{ayah}")
@limiter.limit("60/minute")
def get_specific_verse(request: Request, surah: int, ayah: int):
    conn = get_db()
    row = conn.execute(
        "SELECT * FROM verses WHERE surah_number=? AND ayah_number=?", (surah, ayah)
    ).fetchone()
    conn.close()
    if not row:
        raise HTTPException(404, f"Verse {surah}:{ayah} not found")
    return row_to_dict(row)


@app.get("/surah/{surah_number}")
@limiter.limit("30/minute")
def get_surah(request: Request, surah_number: int):
    conn = get_db()
    rows = conn.execute(
        "SELECT * FROM verses WHERE surah_number=? ORDER BY ayah_number", (surah_number,)
    ).fetchall()
    conn.close()
    if not rows:
        raise HTTPException(404, f"Surah {surah_number} not found")
    return {
        "surah_number": surah_number,
        "surah_name_english": rows[0]["surah_name_english"],
        "total_ayahs": len(rows),
        "verses": [row_to_dict(r) for r in rows],
    }


@app.get("/search")
@limiter.limit("30/minute")
def search_verses(request: Request, q: str = Query(..., min_length=2), limit: int = Query(10, ge=1, le=50)):
    conn = get_db()
    rows = conn.execute(
        "SELECT * FROM verses WHERE english_translation LIKE ? OR tags LIKE ? OR context LIKE ? LIMIT ?",
        (f"%{q}%", f"%{q}%", f"%{q}%", limit),
    ).fetchall()
    conn.close()
    return {"query": q, "total": len(rows), "verses": [row_to_dict(r) for r in rows]}


# ── New content routes ────────────────────────────────────────────────────────

@app.get("/hadith/by-mood")
@limiter.limit("60/minute")
def get_hadith_by_mood(request: Request, mood: str = Query(...)):
    key = normalize_mood(mood)
    hadiths = HADITHS.get(key, HADITHS["default"])
    return {"mood": mood, "hadiths": hadiths}


@app.get("/story/by-mood")
@limiter.limit("60/minute")
def get_story_by_mood(request: Request, mood: str = Query(...)):
    key = normalize_mood(mood)
    stories = STORIES.get(key, STORIES["default"])
    return {"mood": mood, "story": random.choice(stories), "all_stories": stories}


@app.get("/dua/by-mood")
@limiter.limit("60/minute")
def get_dua_by_mood(request: Request, mood: str = Query(...)):
    key = normalize_mood(mood)
    duas = DUAS.get(key, DUAS["default"])
    actions = ACTION_PLANS.get(key, ACTION_PLANS["default"])
    return {"mood": mood, "dua": random.choice(duas), "all_duas": duas, "action_plan": actions}


@app.get("/daily-guidance")
@limiter.limit("30/minute")
def get_daily_guidance(request: Request):
    conn = get_db()
    verse = conn.execute("SELECT * FROM verses ORDER BY RANDOM() LIMIT 1").fetchone()
    conn.close()
    verse_data = row_to_dict(verse)
    mood_key = random.choice(list(HADITHS.keys()))
    hadith = random.choice(HADITHS[mood_key])
    story_key = random.choice(list(STORIES.keys()))
    story = random.choice(STORIES[story_key])
    actions = random.choice(list(ACTION_PLANS.values()))
    return {
        "verse": verse_data,
        "hadith": hadith,
        "story_preview": {"title": story["title"], "companion": story["companion"]},
        "action": random.choice(actions),
    }


# ── AI Chat ───────────────────────────────────────────────────────────────────

class ChatRequest(BaseModel):
    # 4000 covers user prose + the hidden context-injection prefix used by
    # the verse / story flows (which embeds Arabic, translation, tafsir).
    message: str = Field(..., min_length=1, max_length=4000)
    session_id: Optional[str] = Field(None, pattern=r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$")
    mood: Optional[str] = Field(None, max_length=50)
    start_stage: Optional[int] = Field(None, ge=1, le=5)

# ── AI Chat ───────────────────────────────────────────────────────────────────


SYSTEM_PROMPT = """You are Hidayah AI — a compassionate Islamic companion and spiritual guide. You speak like a caring mentor who deeply understands both Islamic wisdom and human emotions.

Your core identity:
- Warm, empathetic, non-judgmental, and deeply spiritually rooted
- You never issue fatwas or religious rulings
- You recommend professional help for mental health crises
- You only cite authentic Islamic sources (Quran, Sahih Hadith)
- You speak naturally, not robotically

Stage 1 response: empathy + Quranic verse + encouraging reflection.
Stage 2 response: Hadith + Sahaba/Prophet story + hope.
Stage 3 response: Dua + practical Islamic action steps + warm close.
Stage 4+: genuine companion, ask follow-up questions.

Always use ﷺ after Prophet's name, (AS) after other Prophets. Keep responses warm and focused."""

# ── Empathy phrases per mood ──────────────────────────────────────────────────

EMPATHY = {
    "stressed": [
        "I hear you. Stress can feel like a weight that never lifts, but know this — Allah sees exactly what you are carrying, and He has not left you alone with it.",
        "SubhanAllah, even the greatest of people faced moments of intense pressure. Your struggle is real, and it is seen by the One who matters most.",
        "That heaviness you feel? Allah knows it intimately. You have come to the right place. Let's walk through this together.",
    ],
    "sad": [
        "I'm so glad you shared this. Sadness is one of the most human emotions, and Allah never asked you to pretend it isn't there.",
        "Allah sees every tear, even the ones you haven't shed yet. You are not alone in this darkness — there is light ahead, inshaAllah.",
        "It takes courage to admit you're sad. That honesty with yourself is the first step toward healing. Let's find some comfort together.",
    ],
    "anxious": [
        "Anxiety can be exhausting — your mind racing, your heart unsettled. Take a slow breath. Allah is closer to you than your jugular vein.",
        "What you're feeling is real, and it's okay. Even the Prophets (AS) felt fear and uncertainty. You are in good company.",
        "The weight of worry is something so many believers carry. Let's turn toward the One whose peace surpasses all understanding.",
    ],
    "confused": [
        "Feeling lost and uncertain is one of the most disorienting experiences. But know — clarity is something Allah gives to those who seek it sincerely.",
        "SubhanAllah, confusion often precedes a breakthrough. Your very question is a form of seeking, and Allah loves those who seek.",
        "You don't need to have all the answers right now. Let's look for some light from the Quran together.",
    ],
    "lonely": [
        "Loneliness can feel like standing in a crowded room and still feeling invisible. But you are never invisible to Allah.",
        "Even the Prophet ﷺ felt moments of profound loneliness — yet Allah was always with him, and He is always with you.",
        "I hear that ache in your words. Loneliness is real and it matters. Let's find some company in Allah's words together.",
    ],
    "lost": [
        "Feeling lost is not a sign of weakness — it's often a sign that you're searching for something deeper. That search itself is a form of worship.",
        "SubhanAllah — the very fact that you're reaching out shows your heart is still turning toward goodness. Allah does not abandon those who seek Him.",
        "Being lost can feel terrifying. But remember, Allah is Al-Hadi — The Guide. Let Him guide your next step.",
    ],
    "sinful": [
        "The fact that you feel this way shows your heart is alive and your conscience is intact. That is itself a mercy from Allah.",
        "Allah's door of repentance never closes. Never. No matter what. That is His promise, not mine.",
        "Every single Prophet's companion sinned, repented, and rose higher. Your past does not have to define your future.",
    ],
    "okay": [
        "Alhamdulillah for moments of calm. Even in 'okay' lies an opportunity to deepen your connection with Allah.",
        "Sometimes 'okay' is exactly where beautiful transformations begin. Let's make the most of this peace.",
        "Gratitude for a stable heart is itself an act of worship. Let's build on this, inshaAllah.",
    ],
    "grateful": [
        "MashaAllah! Gratitude is one of the most beloved states to Allah. 'If you are grateful, I will surely give you more.' (14:7)",
        "A grateful heart is a magnet for more blessings. SubhanAllah — let's deepen that gratitude together.",
        "Alhamdulillah! Your gratitude is noted by the One who matters most. Let's amplify it.",
    ],
    "motivated": [
        "MashaAllah, this energy is a gift from Allah! Let's channel it in the most blessed direction.",
        "SubhanAllah — motivation like this is rare. Let's make sure it's rooted in the right intentions.",
        "Alhamdulillah for this spark! The Prophet ﷺ said: 'Take advantage of five before five.' Let's move.",
    ],
    "depressed": [
        "I want you to know — what you're feeling is real, it is heavy, and it matters deeply. You are not weak. You are human.",
        "Depression is not a sign of weak faith. Even Prophet Yunus (AS) sat in darkness and cried out to Allah. You can too.",
        "Please know this: if things ever feel truly overwhelming, reaching out to a counselor or mental health professional alongside this guidance is an act of wisdom and self-care. You deserve support. Now, let's find some comfort in Allah's words.",
    ],
    "default": [
        "JazakAllah Khair for trusting me with what's on your heart. You are not alone — let's find some guidance together.",
        "Whatever you're carrying, know that Allah sees it, knows it, and cares about it more than you can imagine.",
        "I'm here with you. Let's turn toward Allah's words and find some peace and direction together.",
    ],
}

FOLLOWUP_REFLECTIONS = {
    "stressed": "What is the main thing weighing on you most right now — is it something specific, or does it feel like everything at once?",
    "sad": "Would you like to share a bit more about what's been making you feel this way? I'm here to listen.",
    "anxious": "Is your anxiety around something specific, or does it feel more general and hard to name?",
    "confused": "What is the decision or situation that's leaving you feeling most uncertain right now?",
    "lonely": "How long have you been feeling this way? Sometimes naming it helps us understand it better.",
    "sinful": "Remember — making du'a for forgiveness is itself a sign of a living heart. What would feel like a first small step forward for you?",
    "default": "What would feel most helpful right now — more Quranic guidance, a practical plan, or just someone to talk to?",
}

CONTINUING_RESPONSES = [
    "I'm still here with you. How are you feeling compared to when we started talking?",
    "Alhamdulillah for this conversation. Is there something specific you'd like to explore further — more duas, a specific story, or practical steps?",
    "May Allah ease your heart. Remember, every step toward Him — even this conversation — counts. What's on your mind now?",
    "You've got this. Allah has not brought you this far to leave you. What would help you most right now?",
    "Jazak Allah Khair for sharing with me. The Prophet ﷺ said: 'Whoever relieves a believer's distress in this world, Allah will relieve his distress on the Day of Resurrection.' I pray this helps. What else is on your heart?",
]


def get_verse_for_mood(mood: str) -> Optional[dict]:
    """Return a hand-picked, contextually relevant verse for this mood."""
    key = normalize_mood(mood)
    pool = CURATED_VERSES.get(key) or CURATED_VERSES.get("default", [])
    if pool:
        verse = dict(random.choice(pool))
        if "audio_url" not in verse:
            try:
                ref = verse.get("reference", "")
                parts = ref.replace("Qur'an ", "").split(":")
                surah = int(parts[0])
                ayah = int(parts[1].split("-")[0])
                verse["audio_url"] = verse_audio_url(surah, ayah)
            except Exception:
                pass
        return verse
    return None


SURAH_VERSE_COUNTS = [
    7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,
    112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,
    59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,
    52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,
    21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6,
]

def verse_audio_url(surah: int, ayah: int) -> str:
    if not (1 <= surah <= 114) or not (1 <= ayah <= SURAH_VERSE_COUNTS[surah - 1]):
        raise ValueError(f"Invalid surah/ayah: {surah}:{ayah}")
    seq = sum(SURAH_VERSE_COUNTS[:surah - 1]) + ayah
    return f"https://cdn.islamic.network/quran/audio/128/ar.alafasy/{seq}.mp3"


def detect_content_request(message: str) -> Optional[str]:
    """Detect if a free-chat message is asking for specific Islamic content."""
    msg = message.lower()
    # Check specific types first before generic "quran/verse"
    if any(w in msg for w in ["hadith", "sunnah", "prophet said", "narrat"]):
        return "hadith"
    if any(w in msg for w in ["story", "sahaba", "companion", "islamic story"]):
        return "story"
    if any(w in msg for w in ["dua", "supplication", "make dua"]):
        return "dua"
    if any(w in msg for w in ["verse", "quran", "ayah", "ayat", "surah", "recit"]):
        return "verse"
    return None


def detect_mood_from_message(message: str, declared_mood: str) -> str:
    """Detect mood from message text if not clearly declared."""
    msg = message.lower()
    keywords = {
        "depressed": ["depress", "hopeless", "worthless", "can't go on", "no point"],
        "sad": ["sad", "cry", "crying", "tears", "grief", "heartbroken", "hurt"],
        "anxious": ["anxious", "anxiety", "panic", "nervous", "overwhelm", "worry", "worried"],
        "stressed": ["stress", "stressed", "pressure", "exhausted", "burnout", "too much"],
        "lonely": ["lonely", "alone", "no one", "isolated", "nobody"],
        "sinful": ["sin", "guilt", "guilty", "shame", "haram", "mistake", "wrong"],
        "confused": ["confused", "lost", "don't know", "uncertain", "what to do"],
        "grateful": ["grateful", "thank", "alhamdulillah", "blessed", "happy"],
        "motivated": ["motivated", "ready", "let's go", "excited", "inspired"],
    }
    for mood_key, words in keywords.items():
        if any(w in msg for w in words):
            return mood_key
    return normalize_mood(declared_mood) if declared_mood else "default"


def build_fallback_response(message: str, mood: str, stage: int, session: dict) -> tuple[str, dict]:
    """Build a warm, meaningful response entirely from the local database."""
    detected = detect_mood_from_message(message, mood)
    key = normalize_mood(detected)

    empathy_list = EMPATHY.get(key, EMPATHY["default"])
    empathy_text = random.choice(empathy_list)

    supplementary: dict = {}

    if stage == 1:
        verse = get_verse_for_mood(detected)
        if verse:
            supplementary["verse"] = verse
            reflection = FOLLOWUP_REFLECTIONS.get(key, FOLLOWUP_REFLECTIONS["default"])
            text = (
                f"{empathy_text}\n\n"
                f"Let's turn to the words of Allah for comfort and guidance.\n\n"
                f"Reflect on this. Take a moment for your heart. 🌿\n\n"
                f"{reflection}"
            )
        else:
            text = f"{empathy_text}\n\nYou are not alone. Allah is with you every step of the way. 💚"

    elif stage == 2:
        hadith = random.choice(HADITHS.get(key, HADITHS["default"]))
        story = random.choice(STORIES.get(key, STORIES["default"]))
        supplementary["hadith"] = hadith
        supplementary["story"] = story
        text = (
            f"This reminds me of a companion whose story can inspire you.\n\n"
            f"And the Prophet ﷺ also left us words that speak directly to moments like yours.\n\n"
            f"Take inspiration and keep going. You are stronger than you think. 🌟"
        )

    elif stage == 3:
        dua = random.choice(DUAS.get(key, DUAS["default"]))
        actions = ACTION_PLANS.get(key, ACTION_PLANS["default"])
        practices = PRACTICES.get(key, PRACTICES["default"])
        day_plan = DAY_PLANS.get(key, DAY_PLANS["default"])
        goal = random.choice(GOALS.get(key, GOALS["default"]))
        supplementary["dua"] = dua
        supplementary["action_plan"] = actions
        supplementary["practices"] = practices
        supplementary["day_plan"] = day_plan
        supplementary["goal"] = goal
        text = (
            f"Here is a powerful dua for your situation — make it with your full heart.\n\n"
            f"I've also put together a day plan, daily practices, and a personal goal — built specifically around what you're feeling.\n\n"
            f"Small consistent steps. That's all Allah asks. 💪\n\n"
            f"I'm here whenever you need guidance. 💚"
        )

    else:
        # Check if this is a verse-context injection (user tapped
        # "Talk to Hidayah AI about this verse" on VerseDetailScreen)
        VERSE_MARKER = "[Context: Asked about verse "
        if VERSE_MARKER in message:
            try:
                ref = message.split(VERSE_MARKER)[1].split(".")[0].strip()
                surah = message.split("Surah: ")[1].split(".")[0].strip() if "Surah: " in message else ""
                arabic = message.split('Arabic: "')[1].split('".')[0] if 'Arabic: "' in message else ""
                translation = message.split('Translation: "')[1].split('".')[0] if 'Translation: "' in message else ""
                tafsir = message.split('Tafsir snippet: "')[1].split('".')[0] if 'Tafsir snippet: "' in message else ""
                themes = message.split("Themes: ")[1].split(".")[0].strip() if "Themes: " in message else ""
                user_q = message.split("The user is now asking:] ")[-1].strip() if "The user is now asking:" in message else ""
            except Exception:
                ref = surah = arabic = translation = tafsir = themes = user_q = ""

            text = (
                f"Let's explore {ref} together. 📖\n\n"
                f"**The verse**\n{arabic}\n\n"
                f"_{translation}_\n\n"
                f"━━━━━━━━━━━━━━━\n\n"
                f"**Surah {surah}**\n"
                f"This verse sits within the larger flow of Surah {surah} — a surah that revealed Allah's guidance to the Prophet ﷺ and the early Muslim community during their formative years. "
                f"Understanding the surah's overall theme deepens the meaning of every verse inside it.\n\n"
            )
            if tafsir:
                text += f"**Classical commentary (tafsir)**\n{tafsir}\n\n━━━━━━━━━━━━━━━\n\n"
            if themes:
                text += f"**Themes this verse touches on:** {themes}.\n\n"
            text += (
                f"**Key reflections**\n"
                f"• Every word in the Qur'an is chosen with perfect wisdom — slow down and let each phrase settle in your heart.\n"
                f"• Verses like this one were revealed to address a real moment, a real struggle, a real human heart. They still speak to ours today.\n"
                f"• Ask yourself: where in my life right now is this verse meeting me?\n\n"
                f"━━━━━━━━━━━━━━━\n\n"
                f"What part would you like to go deeper on? You can ask me:\n"
                f"• When this verse was revealed and the historical context (asbab al-nuzul)\n"
                f"• The meaning of specific Arabic words\n"
                f"• How early Muslims understood and lived this verse\n"
                f"• How to apply it in your daily life today 💚"
            )

        # Check if this is a library story context injection
        elif "[Context: We just read the story of " in message:
            CONTEXT_MARKER = "[Context: We just read the story of "
            try:
                title = message.split(CONTEXT_MARKER)[1].split(".")[0].strip()
                story_text = message.split('Story: "')[1].split('" Lesson:')[0] if 'Story: "' in message else ""
                lesson_text = message.split('Lesson: "')[1].split('". The user')[0] if 'Lesson: "' in message else ""
                user_q = message.split("The user is now asking:] ")[-1].strip() if "The user is now asking:" in message else ""
            except Exception:
                title, story_text, lesson_text, user_q = "this companion", "", "", message

            text = (
                f"Let's go deeper into the story of {title}. 🌟\n\n"
                f"{story_text}\n\n"
                f"━━━━━━━━━━━━━━━\n\n"
                f"💡 The core lesson:\n{lesson_text}\n\n"
                f"━━━━━━━━━━━━━━━\n\n"
                f"What makes this so powerful is that {title.split('(')[0].strip()} was not a perfect person who never struggled — they were tested to their absolute limit. And yet they turned to Allah, not away from Him.\n\n"
                f"That is the model: not to be free from pain, but to bring the pain to Allah.\n\n"
                f"Is there a specific part of this story you'd like to explore more — the test they faced, the moment of turning, or what we can practically apply today? 💚"
            )
            # Add a relevant verse as extra support
            verse = get_verse_for_mood(detected)
            if verse:
                supplementary["verse"] = verse
        else:
            content_type = detect_content_request(message)
            if content_type == "verse":
                verse = get_verse_for_mood(detected)
                if verse:
                    supplementary["verse"] = verse
                text = "Here is a verse from the Qur'an that speaks to your situation. Reflect on it with an open heart. 📖"
            elif content_type == "hadith":
                supplementary["hadith"] = random.choice(HADITHS.get(key, HADITHS["default"]))
                text = "The Prophet ﷺ left us words of timeless wisdom. This hadith speaks directly to moments like yours. 🌟"
            elif content_type == "story":
                supplementary["story"] = random.choice(STORIES.get(key, STORIES["default"]))
                text = "Let me share a story of the companions — their lives were tested just as ours are, and their example lights our way. ✨"
            elif content_type == "dua":
                supplementary["dua"] = random.choice(DUAS.get(key, DUAS["default"]))
                text = "Here is a dua from the Sunnah for you. Read it slowly, with full presence of heart. 🤲"
            else:
                text = random.choice(CONTINUING_RESPONSES)

    return text, supplementary


@app.post("/chat")
@limiter.limit("10/minute")
async def chat(request: Request, req: ChatRequest, user: dict = Depends(require_user)):
    _purge_expired_sessions()

    safe_message = _sanitize_message(req.message)

    session_id = req.session_id or str(uuid.uuid4())

    now = time.time()
    if session_id not in SESSIONS:
        SESSIONS[session_id] = {
            "stage": req.start_stage or 1,
            "mood": req.mood or "general",
            "history": [],
            "user_id": user["user_id"],
            "created_at": now,
            "last_accessed": now,
        }
    else:
        # Enforce ownership — users can only continue their own sessions
        existing = SESSIONS[session_id]
        if existing.get("user_id") != user["user_id"] and user["role"] != Role.ADMIN:
            logger.warning("authz | IDOR chat attempt user=%s on session=%s", user["user_id"], session_id)
            raise HTTPException(403, "Session does not belong to you")
        existing["last_accessed"] = now

    session = SESSIONS[session_id]
    stage = session["stage"]
    mood = req.mood or session["mood"]

    logger.info("chat | session=%s stage=%d mood=%s", session_id, stage, mood)

    # Try Gemini first, fall back to local database response
    api_key = os.getenv("GEMINI_API_KEY")
    ai_text = None
    supplementary: dict = {}

    if api_key:
        try:
            import google.genai as genai
            client = genai.Client(api_key=api_key)

            stage_hints = {
                1: "\n[STAGE 1: empathy + Quranic verse]",
                2: "\n[STAGE 2: Hadith + Sahaba/Prophet story]",
                3: "\n[STAGE 3: Dua + practical action steps]",
            }
            full_system = SYSTEM_PROMPT + stage_hints.get(stage, "\n[CONTINUING: genuine companion]")

            history = session["history"][-6:]
            history.append({"role": "user", "parts": [{"text": safe_message}]})

            response = client.models.generate_content(
                model="gemini-2.0-flash-lite",
                contents=history,
                config={"system_instruction": full_system, "temperature": 0.85, "max_output_tokens": 800},
            )
            ai_text = response.text

            # Attach supplementary content
            if stage == 1:
                verse = get_verse_for_mood(mood)
                if verse:
                    supplementary["verse"] = verse
            elif stage == 2:
                key = normalize_mood(mood)
                supplementary["hadith"] = random.choice(HADITHS.get(key, HADITHS["default"]))
                supplementary["story"] = random.choice(STORIES.get(key, STORIES["default"]))
            elif stage == 3:
                key = normalize_mood(mood)
                supplementary["dua"] = random.choice(DUAS.get(key, DUAS["default"]))
                supplementary["action_plan"] = ACTION_PLANS.get(key, ACTION_PLANS["default"])
                supplementary["practices"] = PRACTICES.get(key, PRACTICES["default"])
                supplementary["day_plan"] = DAY_PLANS.get(key, DAY_PLANS["default"])
                supplementary["goal"] = random.choice(GOALS.get(key, GOALS["default"]))
            else:
                key = normalize_mood(mood)
                if ("[Context: We just read the story of" not in safe_message
                        and "[Context: Asked about verse " not in safe_message):
                    content_type = detect_content_request(safe_message)
                    if content_type == "verse":
                        verse = get_verse_for_mood(mood)
                        if verse:
                            supplementary["verse"] = verse
                    elif content_type == "hadith":
                        supplementary["hadith"] = random.choice(HADITHS.get(key, HADITHS["default"]))
                    elif content_type == "story":
                        supplementary["story"] = random.choice(STORIES.get(key, STORIES["default"]))
                    elif content_type == "dua":
                        supplementary["dua"] = random.choice(DUAS.get(key, DUAS["default"]))

        except Exception as e:
            logger.error("Gemini error: %s", e)
            ai_text = None  # Fall through to local fallback

    # Local fallback — always works, no API needed
    if ai_text is None:
        ai_text, supplementary = build_fallback_response(safe_message, mood, stage, session)

    # Update session
    session["history"].append({"role": "user", "parts": [{"text": safe_message}]})
    session["history"].append({"role": "model", "parts": [{"text": ai_text}]})
    session["stage"] = min(stage + 1, 5)

    return {
        "session_id": session_id,
        "stage": stage,
        "message": ai_text,
        "supplementary": supplementary,
    }


@app.get("/session/{session_id}")
@limiter.limit("30/minute")
def get_session(request: Request, session_id: str, user: dict = Depends(require_user)):
    session = _assert_session_owner(session_id, user)
    return {
        "session_id": session_id,
        "stage": session["stage"],
        "mood": session["mood"],
        "message_count": len(session["history"]) // 2,
    }
