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

```bash
# Backend
cd /path/to/hidayah_AI
source venv/bin/activate
uvicorn main:app --reload --port 8000

# Frontend (new terminal)
cd hidayah_app
npx expo start
# Press w to open in browser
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
