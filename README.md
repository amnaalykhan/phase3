# Hidayah AI 🌿

An Islamic emotional and spiritual guidance companion — provides Quranic verses, Hadith, Sahaba stories, duas, and personalised day plans based on how you're feeling.

## Stack

| Layer | Tech |
|-------|------|
| Backend | FastAPI + SQLite (Python) |
| Frontend | Expo React Native (TypeScript) |
| AI | Google Gemini (optional) + local fallback |
| Database | 6,236 Quran verses, 22 emotions |

## Run locally

### 1. Clone & install

```bash
git clone https://github.com/amnaalykhan/hidayah-ai.git
cd hidayah-ai

# Backend (Python 3.10+)
python3 -m venv venv
source venv/bin/activate            # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Frontend (Node 18+)
cd hidayah_app
npm install
cd ..
```

### 2. Start the backend (Terminal 1)

```bash
source venv/bin/activate
uvicorn main:app --reload --port 8000
```

- API root: http://localhost:8000
- Interactive docs: http://localhost:8000/docs

### 3. Start the frontend (Terminal 2)

```bash
cd hidayah_app
npx expo start
```

Then:

| Key | Opens app on |
|-----|--------------|
| `w` | Web browser (http://localhost:8081) |
| `i` | iOS Simulator (requires Xcode) |
| `a` | Android Emulator (requires Android Studio) |
| Scan QR | Physical device via Expo Go app |

> **Note:** if testing on a physical device, change `BASE_URL` in
> `hidayah_app/src/api/index.ts` from `localhost` to your computer's LAN IP
> (e.g. `http://192.168.1.42:8000`).

### 4. Optional: enable Gemini AI

Create a `.env` in the repo root:

```bash
GEMINI_API_KEY=your_key_here
```

Without this key, the app falls back to the local rule-based responder.

### Quick health check

```bash
curl http://localhost:8000/stats
curl "http://localhost:8000/verse/by-mood?mood=anxious"
```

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
