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
