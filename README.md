# Hidayah AI 🌿

An Islamic emotional and spiritual guidance companion — provides Quranic verses, Hadith, Sahaba stories, duas, and personalised day plans based on how you're feeling.

## Stack

| Layer | Tech |
|-------|------|
| Backend | FastAPI + SQLite (Python) |
| Frontend | Expo React Native (TypeScript) |
| AI | Google Gemini (optional) + local fallback |
| Database | 6,236 Quran verses, 22 emotions |

## Run locally — Step by step

You'll need **two terminal tabs**: one for the backend, one for Expo. Both
stay running while you test on your phone.

> ⚠️ **Use exactly one clone, in one place.** Cloning twice (e.g. once
> under `~/Desktop/hidayah_AI` and again under `~/hidayah-ai`) causes
> hours of debugging when you accidentally run the backend or Expo
> from the wrong copy. Pick one path and stick with it.

### 1. One-time setup (~5 min)

Below uses `~/hidayah-ai` as the clone path — substitute your own.

```bash
git clone https://github.com/amnaalykhan/hidayah-ai.git ~/hidayah-ai
cd ~/hidayah-ai

# --- Backend (Python 3.9+) ---------------------------------------------
python3 -m venv venv
source venv/bin/activate
# On Windows use: venv\Scripts\activate
pip install -r requirements.txt

# --- Frontend (Node 18+) -----------------------------------------------
cd hidayah_app
npm install
# Native Expo modules referenced in app.json (idempotent — safe to re-run):
npx expo install expo-secure-store expo-av expo-location expo-notifications \
                 expo-sensors expo-speech expo-constants
cd ..

# --- Create .env in the REPO ROOT --------------------------------------
# JWT_SECRET is required (used for auth tokens). GEMINI_API_KEY is
# optional — if omitted, the chat falls back to a local rule-based
# responder.
cat > .env <<EOF
JWT_SECRET=$(python3 -c "import secrets; print(secrets.token_urlsafe(48))")
# Uncomment if you have one:
# GEMINI_API_KEY=your_key_here
EOF
```

> The `.env` file is gitignored. Generate a fresh `JWT_SECRET` per
> environment (laptop vs. production).
>
> The Quran database (`hidayah.db`, 5.9 MB with all 6,236 verses) is
> committed to the repo, so a fresh clone already has full Quran data.
> You do **not** need to run `seed_db.py` for normal use — it only
> seeds ~50 sample verses for schema testing.

### 2. Start the backend — Terminal 1

> Replace `~/hidayah-ai` with wherever you cloned it. Anywhere the README
> shows that path, use the real one on your machine.

> **Run each command on its own line.** Don't paste inline `# comments`
> after a command — interactive zsh doesn't treat `#` as a comment by
> default and you'll get `cd: too many arguments`.

```bash
cd ~/hidayah-ai
source venv/bin/activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

- `--host 0.0.0.0` is **required** for testing on a phone — without it
  uvicorn only listens on `127.0.0.1` and your phone can't reach it.
- Look for `INFO: Application startup complete.` in the output.
- Sanity check from a third terminal: `curl http://localhost:8000/stats`
  → should return JSON with verse counts.
- Interactive docs: http://localhost:8000/docs

### 3. Start the frontend — Terminal 2

```bash
cd ~/hidayah-ai/hidayah_app
npx expo start
```

You'll see a QR code appear in the terminal. **Leave this running.**

### 4. Open on your phone (no build required)

1. Install **Expo Go** on your phone (free):
   - iPhone → [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android → [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
2. Make sure your **phone and laptop are on the same Wi-Fi** (status bar
   should NOT say LTE / 4G / 5G).
3. Scan the QR code from Terminal 2:
   - iPhone → open **Camera** app, point at the QR, tap the yellow banner
   - Android → open **Expo Go**, tap *Scan QR code*
4. The app downloads and opens in ~30 seconds. It auto-detects your
   laptop's LAN IP from Expo's manifest, so chat/Quran-verse fetches reach
   the backend at `http://<your-laptop-ip>:8000` automatically.

### 5. Also useful

| Key in Expo terminal | Action |
|---|---|
| `r` | Reload the app on your phone after a code change |
| `w` | Open the app in a desktop browser (http://localhost:8081) |
| `i` | Open in iOS Simulator (requires Xcode) |
| `a` | Open in Android Emulator (requires Android Studio) |
| `j` | Open Chrome DevTools for the app |

### Troubleshooting

| Symptom | Fix |
|---|---|
| `RuntimeError: JWT_SECRET env var must be set` | You skipped the `.env` step. Run the `cat > .env` block above. |
| `ModuleNotFoundError: No module named 'pyotp'` | venv missing deps. Run `source venv/bin/activate && pip install -r requirements.txt` |
| `PluginError: Failed to resolve plugin for module "expo-secure-store"` | Native module not installed. Run `cd hidayah_app && npx expo install expo-secure-store && npm install` |
| Phone shows "request timed out" or "could not connect" | Either backend isn't running, or it's only bound to `127.0.0.1`. Restart with `--host 0.0.0.0`. Also confirm phone is on Wi-Fi, not cellular. |
| Chat says "I'm having trouble connecting" | Either the backend is unreachable, the running uvicorn is stale (its `--reload` missed a change — restart manually), or you reset the backend without resetting the app's stored token. The app now auto-registers an anonymous account on first launch and retries once on 401, so this should self-heal — but if it persists, clear the app's data (long-press Expo Go → Clear Cache) and reload. |
| Library tab empty / Surah pages 500 | Stale uvicorn process. `Ctrl+C` Terminal 1 and re-run `uvicorn main:app --reload --host 0.0.0.0 --port 8000`. Verify with `curl http://localhost:8000/verse/by-mood?mood=anxious&count=1`. |
| QR works but app shows old screens | In the Expo terminal press `r` to reload. Or shake phone → Reload. |
| Backend keeps crashing after edit | The crash log is in Terminal 1. The Python traceback bottom line tells you what's missing. |

### Audio note

The new reciter audio (per-ayah recitation, 99 Names, Adhan) plays even
when your iPhone is on silent mode — the app explicitly opts in via
`Audio.setAudioModeAsync({ playsInSilentModeIOS: true })` at startup.

## Building for iOS / Android (test on phone)

The app uses [EAS Build](https://docs.expo.dev/build/introduction/) — Expo's cloud build service. No Xcode / Android Studio required locally.

### 1. One-time setup

```bash
cd hidayah_app
npm install -g eas-cli           # if you don't have it
eas login                        # sign in to your Expo account (free)
eas init                         # links this project to your account
```

### 2. Point the app at your backend

The bundled app reads `EXPO_PUBLIC_API_BASE` at build time. Pick one:

- **Local backend** (laptop + phone on same Wi-Fi): use your laptop's LAN IP, e.g. `http://192.168.1.42:8000`.
  - Find your IP: macOS `ipconfig getifaddr en0` · Linux `hostname -I` · Windows `ipconfig`.
  - Start backend bound to all interfaces: `uvicorn main:app --reload --host 0.0.0.0 --port 8000`.
- **Deployed backend**: use the public URL.

Edit `hidayah_app/eas.json`, in the `preview` profile:

```jsonc
"env": { "EXPO_PUBLIC_API_BASE": "http://192.168.1.42:8000" }
```

### 3. Build the installable

**Android APK** (no developer account needed — sideload onto any device):

```bash
eas build -p android --profile preview
```

When it finishes, EAS gives you a URL. Open it on your Android phone and tap *Install* (you may need to enable "Install unknown apps" for your browser).

**iOS** — two options:

- *No Apple Developer account* → install on the iOS Simulator only:
  ```bash
  eas build -p ios --profile preview-sim
  ```
  Then download the `.tar.gz`, extract, and drag the `.app` onto a running iOS Simulator window.
- *With Apple Developer account ($99/yr)* → install on a real iPhone via TestFlight:
  ```bash
  eas build -p ios --profile preview
  ```
  EAS will prompt for your Apple credentials and provision a signing cert. After build, run `eas submit -p ios` to send to TestFlight.

### 4. Faster iteration: Expo Go

If you just want to scan a QR and try the app on your phone without a full build (UI works; native modules like background notifications won't):

```bash
cd hidayah_app
npx expo start --tunnel          # tunnel makes it reachable across networks
```

Install the **Expo Go** app from the App Store / Play Store, then scan the QR.

## Conversation flow

| Stage | Content |
|-------|---------|
| 1 | Empathy + Quranic verse (with story context + personal bridge) |
| 2 | Authentic Hadith + Sahaba/Prophet story |
| 3 | Dua + Daily practices + Tabbed day plan + Personal goal |
| 4+ | Free companion chat |

## API endpoints

```
GET  /verse/by-mood?mood=stressed
GET  /hadith/by-mood?mood=sad
GET  /story/by-mood?mood=anxious
GET  /dua/by-mood?mood=lonely
GET  /daily-guidance
GET  /search?q=patience
POST /chat
```

Interactive docs: http://localhost:8000/docs

## Branching

```
main          ← stable, protected
feature/xxx   ← all new work, PRed to main
```
