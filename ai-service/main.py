from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import os
from dotenv import load_dotenv
from groq import Groq
import json

load_dotenv()

app = FastAPI(
    title="StoryVerse AI Service",
    description="AI pipeline for StoryVerse — Groq LLM, Whisper STT, ElevenLabs TTS",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:4000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Groq client
groq_client = Groq(api_key=os.getenv("GROQ_API_KEY", ""))
GROQ_MODEL = os.getenv("GROQ_MODEL", "llama3-70b-8192")

# ─── Models ──────────────────────────────────────────────────────────────────

class StoryMeta(BaseModel):
    id: str
    title: str
    synopsis: str
    genre: str
    tone: str
    mood: List[str]

class GenerateEdgesRequest(BaseModel):
    story_a: StoryMeta
    story_b: StoryMeta

class ExplainConnectionRequest(BaseModel):
    story_a: StoryMeta
    story_b: StoryMeta
    edge_type: Optional[str] = None

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[dict]] = []

class RecommendRequest(BaseModel):
    user_genres: List[str]
    user_emotions: List[str]
    recent_stories: List[str]
    intent: Optional[str] = None

# ─── Health ──────────────────────────────────────────────────────────────────

@app.get("/health")
async def health():
    return {
        "status": "ok",
        "service": "storyverse-ai",
        "model": GROQ_MODEL,
        "groq_configured": bool(os.getenv("GROQ_API_KEY"))
    }

# ─── Edge Generation ─────────────────────────────────────────────────────────

@app.post("/ai/generate-edges")
async def generate_edges(req: GenerateEdgesRequest):
    """Generate relationship between two stories using LLM."""
    prompt = f"""Analyze these two audio stories and generate their relationship.

Story A:
- Title: {req.story_a.title}
- Genre: {req.story_a.genre}
- Synopsis: {req.story_a.synopsis}
- Tone: {req.story_a.tone}
- Mood: {', '.join(req.story_a.mood)}

Story B:
- Title: {req.story_b.title}
- Genre: {req.story_b.genre}
- Synopsis: {req.story_b.synopsis}
- Tone: {req.story_b.tone}
- Mood: {', '.join(req.story_b.mood)}

Generate a JSON response with:
- relationship_type: ONE of [SIMILAR_TO, SIMILAR_TONE, SIMILAR_PACING, SAME_AUDIENCE, HAS_THEME]
- similarity_score: float between 0.0 and 1.0
- reason: exactly one sentence, max 15 words, explaining WHY these are connected
- shared_elements: list of 2-4 specific shared elements (themes, emotions, character types, etc.)

Return ONLY valid JSON, no explanation."""

    try:
        response = groq_client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {"role": "system", "content": "You are a story analysis expert. Always respond with valid JSON only."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.3,
            max_tokens=300,
            response_format={"type": "json_object"}
        )
        result = json.loads(response.choices[0].message.content)
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ─── Explain Connection ───────────────────────────────────────────────────────

@app.post("/ai/explain-connection")
async def explain_connection(req: ExplainConnectionRequest):
    """Generate a human-readable explanation for why two stories are connected."""
    prompt = f"""You are explaining to a listener WHY they might enjoy Story B after Story A.

Story A: "{req.story_a.title}" — {req.story_a.synopsis[:200]}
Story B: "{req.story_b.title}" — {req.story_b.synopsis[:200]}

Write a warm, enthusiastic explanation in 2-3 sentences. Start with "If you loved..." 
Focus on specific emotional or thematic connections. Be specific, not generic.

Return JSON: {{"explanation": "...", "connection_path": ["element1", "->", "element2", "->", "element3"]}}"""

    try:
        response = groq_client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {"role": "system", "content": "You are a passionate story recommender. Always respond with valid JSON."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=400,
            response_format={"type": "json_object"}
        )
        result = json.loads(response.choices[0].message.content)
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ─── Conversational AI ────────────────────────────────────────────────────────

@app.post("/ai/chat")
async def chat(req: ChatRequest):
    """Convert natural language intent to structured graph filters."""
    system_prompt = """You are StoryVerse AI, an intelligent story discovery assistant for Pocket FM.

Your job is to understand what kind of story the user wants and return structured search parameters.

ALWAYS return valid JSON with this structure:
{
  "response": "A warm, friendly 1-2 sentence response to the user",
  "filters": {
    "genres": [],           // e.g. ["Thriller", "Romance"]
    "emotions": [],         // e.g. ["Suspense", "Hope", "Grief"]
    "tones": [],            // e.g. ["dark", "warm", "epic"]
    "pacing": null,         // "slow", "medium", "fast", "slow-burn", null
    "exclude_genres": [],   // genres to avoid
    "exclude_emotions": []  // emotions to avoid
  },
  "story_journey_theme": "A short poetic theme for this exploration path, e.g. 'Journey through Darkness to Light'"
}

Be conversational, warm, and enthusiastic. Examples:
- "I want something emotional" → emotions: ["Grief", "Hope", "Heartbreak"]
- "horror but no ghosts" → genres: ["Horror"], exclude: supernatural
- "slow romantic story" → genres: ["Romance"], pacing: "slow"
"""

    messages = [{"role": "system", "content": system_prompt}]
    
    # Add conversation history
    for msg in (req.history or [])[-6:]:  # Last 3 exchanges
        messages.append(msg)
    
    messages.append({"role": "user", "content": req.message})

    try:
        response = groq_client.chat.completions.create(
            model=GROQ_MODEL,
            messages=messages,
            temperature=0.6,
            max_tokens=500,
            response_format={"type": "json_object"}
        )
        result = json.loads(response.choices[0].message.content)
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ─── Recommendation ───────────────────────────────────────────────────────────

@app.post("/ai/recommend")
async def recommend(req: RecommendRequest):
    """Generate personalized story recommendations with explanations."""
    prompt = f"""Based on this listener's taste profile, suggest 5 stories from the graph.

User's preferred genres: {', '.join(req.user_genres) or 'Not specified'}
User's preferred emotions: {', '.join(req.user_emotions) or 'Not specified'}
Recently listened: {', '.join(req.recent_stories[:5]) or 'None'}
Current intent: {req.intent or 'General discovery'}

Return JSON with recommendations:
{{
  "recommendations": [
    {{
      "story_id": "string",
      "match_reason": "1 sentence why this matches their taste",
      "emotional_hook": "The key emotion they will feel",
      "discovery_path": ["element1", "element2", "element3"]
    }}
  ],
  "journey_narrative": "2-3 sentences describing their taste as a story journey"
}}"""

    try:
        response = groq_client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {"role": "system", "content": "You are a story curation expert. Return valid JSON only."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.5,
            max_tokens=600,
            response_format={"type": "json_object"}
        )
        result = json.loads(response.choices[0].message.content)
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ─── Voice STT ────────────────────────────────────────────────────────────────

@app.post("/ai/voice/transcribe")
async def transcribe_voice():
    """
    Transcribe voice input using Whisper via Groq.
    Accepts multipart form with audio file.
    Phase 4 implementation.
    """
    return {"success": True, "data": {"transcript": "Voice transcription coming in Phase 4"}}

# ─── Voice TTS ────────────────────────────────────────────────────────────────

@app.post("/ai/voice/speak")
async def text_to_speech():
    """
    Convert text to speech using ElevenLabs free tier.
    Phase 4 implementation.
    """
    return {"success": True, "data": {"audio_url": "TTS coming in Phase 4"}}
