# StoryVerse AI 🗺️
## *Google Maps for Stories — powered by AI*

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![Neo4j](https://img.shields.io/badge/Neo4j-5.15-green?logo=neo4j)](https://neo4j.com)
[![Groq](https://img.shields.io/badge/AI-Groq_Llama_3-orange)](https://groq.com)

---

## 🚀 Quick Start

### Prerequisites
- Docker + Docker Compose
- Node.js 20+
- Python 3.12+ (for AI service development)
- Groq API key (free at [console.groq.com](https://console.groq.com))

### 1. Configure API Keys

```bash
# Edit .env and add your Groq key
GROQ_API_KEY=your_groq_api_key_here
```

### 2. Start Everything

```bash
docker-compose up --build
```

### 3. Seed the Graph

After containers start, open Neo4j Browser at http://localhost:7474 and run the seed script:

```
# Option A: Neo4j Browser (localhost:7474)
# Copy & paste: infrastructure/neo4j/seed.cypher

# Option B: CLI
docker exec -i storyverse-neo4j cypher-shell -u neo4j -p storyverse123 < infrastructure/neo4j/seed.cypher
```

### 4. Open the App

| Service | URL |
|---|---|
| 🌐 Frontend (StoryVerse) | http://localhost:3000 |
| 🔧 Backend API | http://localhost:4000 |
| 🤖 AI Service | http://localhost:8000 |
| 🗄️ Neo4j Browser | http://localhost:7474 |

---

## 🗂️ Project Structure

```
storyverse/
├── frontend/          # Next.js 14 + TypeScript + Tailwind + React Flow
├── backend/           # Node.js + Express + TypeScript + Neo4j driver
├── ai-service/        # Python FastAPI + Groq (Llama 3)
├── mcp-server/        # Python MCP server (Phase 6)
├── infrastructure/
│   ├── neo4j/
│   │   └── seed.cypher   # 30 stories + 50+ connections
│   └── postgres/
│       └── init.sql      # Schema migrations
└── docker-compose.yml
```

---

## 🎯 Features

### ✅ Phase 1 — Interactive Story Graph (COMPLETE)
- 30 mock stories across 6 genres: Thriller, Romance, Fantasy, Mystery, Drama, Horror
- Click-to-select: story detail panel slides in from right
- Double-click to expand: neighbors animate in
- Edge labels show WHY stories are connected (hover for full reason)
- Minimap, zoom, pan, drag
- Search bar with live Neo4j results
- Genre color-coded nodes + legend

### 🔜 Phase 2 — AI Recommendations (NEXT)
- Groq LLM generates new graph edges automatically
- "Why recommended?" chain explanation
- Personalized traversal

### 🔜 Phase 3 — Conversational AI
- "I want something emotional" → graph filters → matching stories
- Story Journey path visualization

### 🔜 Phase 4 — Voice Assistant
- Speak → Whisper STT → AI → ElevenLabs TTS
- Graph animates while AI responds

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, TypeScript, TailwindCSS, React Flow, Framer Motion |
| Backend | Node.js, Express, TypeScript |
| Graph DB | Neo4j 5.15 |
| Relational DB | PostgreSQL 16 |
| AI | Groq API (Llama 3 70B / 405B) |
| Voice STT | Whisper (via Groq) |
| Voice TTS | ElevenLabs Free Tier |
| MCP | Python FastAPI |

---

## 📊 Graph Model

```cypher
(:Story)-[:SIMILAR_TO {score, reason}]->(:Story)
(:Story)-[:SIMILAR_TONE {score}]->(:Story)
(:Story)-[:SIMILAR_PACING {score}]->(:Story)
(:Story)-[:SAME_AUDIENCE {score}]->(:Story)
(:Story)-[:HAS_THEME {weight}]->(:Theme)
(:Story)-[:HAS_EMOTION {weight}]->(:Emotion)
(:Story)-[:BELONGS_TO]->(:Genre)
(:Story)-[:HAS_CHARACTER]->(:Character)
```

---

*Built for the Pocket FM Hackathon 2026*
