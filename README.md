# StoryVerse AI 🗺️

> **Google Maps for Stories — Powered by AI & Knowledge Graphs**  
> *Built for Pocket FM Hackathon 2026*

[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-green?logo=node.js&logoColor=white)](https://nodejs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Neo4j](https://img.shields.io/badge/Neo4j-5.15-008CC1?logo=neo4j&logoColor=white)](https://neo4j.com)
[![Groq](https://img.shields.io/badge/AI-Groq_Llama_3.3_70B-orange?logo=groq&logoColor=white)](https://groq.com)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 📖 Overview

Traditional audio content platforms rely on **black-box recommendation algorithms** (*"People who listened to X also listened to Y"*). These systems lack transparency, fail to explain *why* content was recommended, and prevent users from intentionally exploring thematic branches.

**StoryVerse AI** replaces static lists with an **interactive Story Knowledge Graph** (*"Google Maps for Stories"*).
- Every **Node** represents a Story, Genre, Theme, or Emotion.
- Every **Edge** represents an explicit, human-understandable relationship with an AI-generated explanation (e.g., `SIMILAR_TONE`, `SIMILAR_PACING`, `SAME_AUDIENCE`, `HAS_THEME`).
- Users can visually zoom, drag, double-click to expand nodes, search semantically, chat in natural language, or navigate via voice commands.

---

## 📋 Table of Contents
1. [Key Features](#-key-features)
2. [System Architecture](#-system-architecture)
3. [Tech Stack](#-tech-stack)
4. [Quick Start & Installation](#-quick-start--installation)
5. [Graph Database Schema](#-graph-database-schema)
6. [Model Context Protocol (MCP) Integration](#-model-context-protocol-mcp-integration)
7. [Detailed Documentation Links](#-detailed-documentation-links)
8. [Project Structure](#-project-structure)
9. [License & Acknowledgements](#-license--acknowledgements)

---

## 🎯 Key Features

- 🗺️ **Interactive Story Graph Canvas**: Built with React Flow. Features zoom, pan, drag, minimap, genre color coding, and animated node expansion on double-click.
- 🤖 **AI-Driven Relationship Generation**: Groq (Llama-3.3 70B) analyzes story metadata and synopses to automatically generate explicit relationship edges (`SIMILAR_TO`, `SIMILAR_TONE`, `SAME_AUDIENCE`) with 1-sentence explanations.
- 💬 **Conversational AI Intent Search**: Translates natural language prompts (e.g., *"I want a slow romantic thriller with no ghosts"*) into structured Cypher graph queries.
- 🎙️ **Hands-Free Voice Assistant**: Voice search powered by Web Speech STT, Groq intent parsing, and OpenAI TTS (`tts-1`) spoken responses with automatic canvas navigation.
- 🔌 **Model Context Protocol (MCP) Server**: Allows external AI tools (Claude Desktop, Cursor, ChatGPT) to inspect user taste profiles and retrieve graph-backed recommendations.
- 📊 **Explainable Recommendations**: Replaces black-box recommendations with multi-hop visual exploration paths.

---

## 🏗️ System Architecture

StoryVerse AI operates as a decoupled microservices architecture orchestrating 4 primary tiers:

```mermaid
graph TB
    subgraph Client ["Client Layer (Browser)"]
        UI["🌐 Next.js 14 Frontend<br/>(React Flow Canvas + Web Speech)"]
    end

    subgraph CoreAPI ["Core API Services"]
        NodeBackend["⚡ Node.js / Express API<br/>(Port 4000)"]
    end

    subgraph AIService ["AI Engine Microservice"]
        PyFastAPI["🤖 Python FastAPI Service<br/>(Port 8000)"]
        GroqLLM["⚡ Groq API<br/>(Llama 3.3 70B / 3.1 8B)"]
        OpenAITTS["🎙️ OpenAI API<br/>(GPT-4o & TTS-1)"]
    end

    subgraph DataStore ["Database Layer"]
        Neo4jDB[("🗄️ Neo4j 5.15<br/>Graph Database<br/>(Port 7687 / 7474)")]
    end

    UI -->|REST / Graph Queries| NodeBackend
    UI -->|Natural Language / Voice| PyFastAPI
    NodeBackend -->|Cypher Driver| Neo4jDB
    PyFastAPI --> GroqLLM
    PyFastAPI --> OpenAITTS
    PyFastAPI -->|Dynamic Edge Creation| NodeBackend
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose / Rationale |
|---|---|---|
| **Frontend** | Next.js 14 (App Router), TypeScript, React Flow, TailwindCSS, Framer Motion | SSR/ISR support, interactive SVG graph canvas, fluid micro-animations. |
| **Backend API** | Node.js, Express, TypeScript, `neo4j-driver` | High-throughput non-blocking I/O, graph query orchestration. |
| **AI Microservice** | Python 3.12, FastAPI, Pydantic, Uvicorn | LLM intent parsing, prompt formatting, edge generation. |
| **Graph DB** | Neo4j 5.15 | Native Index-Free Adjacency ($O(1)$ multi-hop traversals). |
| **AI Models** | Groq Llama-3.3 70B / Llama-3.1 8B | 500+ tok/sec LPU inference for real-time graph filtering. |
| **Voice Engine** | OpenAI TTS (`tts-1`, Alloy voice) + Web Speech API | Ultra-realistic spoken AI responses. |
| **Protocol** | Model Context Protocol (MCP) | Interoperability with external AI assistants (Claude, Cursor). |
| **Containerization**| Docker & Docker Compose | Single-command multi-container deployment. |

---

## 🚀 Quick Start & Installation

### Prerequisites
- [Docker](https://www.docker.com/) & Docker Compose
- [Node.js 20+](https://nodejs.org/) (for local development)
- [Python 3.12+](https://www.python.org/) (for local AI service development)
- [Groq API Key](https://console.groq.com) (Free tier available)
- [OpenAI API Key](https://platform.openai.com) (Optional, for TTS voice playback)

### 1. Clone & Configure Environment

```bash
git clone https://github.com/rajnishkumar13500/PocketFM_BeyondStories.git
cd storyverse

# Copy environment template
cp .env.example .env
```

Edit `.env` and set your API keys:
```env
GROQ_API_KEY=your_groq_api_key_here
OPENAI_API_KEY=your_openai_api_key_here  # Optional
NEO4J_URI=bolt://neo4j:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=storyverse123
```

### 2. Start All Services via Docker

```bash
docker-compose up --build
```

### 3. Seed the Neo4j Graph Database

After containers start, run the seed script to populate stories and relationships:

```bash
# Seeding via CLI
docker exec -i storyverse-neo4j cypher-shell -u neo4j -p storyverse123 < infrastructure/neo4j/seed.cypher
```

*(Alternatively, copy the contents of `infrastructure/neo4j/seed.cypher` into Neo4j Browser at http://localhost:7474)*

### 4. Service Endpoints

| Service | Port / URL | Description |
|---|---|---|
| 🌐 **Frontend App** | [http://localhost:3000](http://localhost:3000) | Interactive StoryVerse Map UI |
| ⚡ **Backend API** | [http://localhost:4000](http://localhost:4000) | Node.js Express REST API |
| 🤖 **AI Microservice** | [http://localhost:8000](http://localhost:8000) | Python FastAPI AI Service & OpenAPI Docs (`/docs`) |
| 🗄️ **Neo4j Browser** | [http://localhost:7474](http://localhost:7474) | Graph Database Studio |

---

## 📊 Graph Database Schema

```cypher
(:Story)-[:SIMILAR_TO {score, reason}]->(:Story)
(:Story)-[:SIMILAR_TONE {score, reason}]->(:Story)
(:Story)-[:SIMILAR_PACING {score, reason}]->(:Story)
(:Story)-[:SAME_AUDIENCE {score, reason}]->(:Story)
(:Story)-[:HAS_THEME {weight}]->(:Theme)
(:Story)-[:HAS_EMOTION {weight}]->(:Emotion)
(:Story)-[:BELONGS_TO]->(:Genre)
```

```mermaid
erDiagram
    STORY {
        string id PK
        string title
        string synopsis
        string genre
        string tone
        string pacing
        float rating
        string[] mood
    }
    THEME { string name PK }
    EMOTION { string name PK }

    STORY ||--o{ STORY : SIMILAR_TO
    STORY ||--o{ STORY : SIMILAR_TONE
    STORY }|--|| THEME : HAS_THEME
    STORY }|--|| EMOTION : HAS_EMOTION
```

---

## 🔌 Model Context Protocol (MCP) Integration

StoryVerse includes a native Python MCP Server located at [`mcp-server/`](file:///d:/PocketFM%20Hackthon/Storyverse/mcp-server).

### Exposed MCP Tools
- `getUserTaste()`: Retrieves the user's listened genres, mood preferences, and history.
- `recommendStories(intent)`: Fetches AI recommendations based on graph node traversals.
- `explainRecommendation(storyA, storyB)`: Returns the graph edge explanation for why two stories are connected.

### Integrating with Claude Desktop / Cursor
Add the following to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "storyverse": {
      "command": "python",
      "args": ["d:/PocketFM Hackthon/Storyverse/mcp-server/main.py"]
    }
  }
}
```

---

## 📚 Detailed Documentation Links

For deep technical dives, system flows, and Q&A guides, refer to the project documentation:

- 📘 **[learn.md](file:///d:/PocketFM%20Hackthon/Storyverse/learn.md)** — Architectural design, complete sequence diagrams, Neo4j Index-Free Adjacency analysis, hybrid similarity algorithms, and tech stack rationale.
- ❓ **[question.md](file:///d:/PocketFM%20Hackthon/Storyverse/question.md)** — 15+ comprehensive technical Q&As covering graph performance, cold-start handling, voice pipelines, fallback security, and scaling to millions of nodes.

---

## 🗂️ Project Structure

```
storyverse/
├── frontend/                 # Next.js 14 + TypeScript + Tailwind + React Flow
│   ├── app/                  # App router pages & API routes
│   └── components/           # GraphCanvas, StoryDrawer, VoiceAssistant
├── backend/                  # Node.js + Express + TypeScript
│   └── src/
│       ├── features/graph/   # Graph controller, service & repository
│       └── infrastructure/   # Neo4j client setup
├── ai-service/               # Python 3.12 FastAPI microservice
│   └── main.py               # Groq LLM, OpenAI TTS, Chat & Edge generation
├── mcp-server/               # Python MCP Server (Model Context Protocol)
├── infrastructure/
│   └── neo4j/
│       └── seed.cypher       # Seed graph dataset (30 stories + relationships)
├── learn.md                  # Complete System Architecture & Similarity Engine Docs
├── question.md               # Technical Q&A & Interview Knowledge Base
└── docker-compose.yml        # Multi-container orchestration
```

---

## 📄 License & Acknowledgements

This project is open-source software licensed under the **[MIT License](file:///d:/PocketFM%20Hackthon/Storyverse/LICENSE)**.

*Built with ❤️ for the **Pocket FM Hackathon 2026***
