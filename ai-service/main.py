from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from pydantic import BaseModel
from typing import Optional, List
import os
import base64
from dotenv import load_dotenv
from openai import OpenAI
import json

load_dotenv()

app = FastAPI(
    title="StoryVerse AI Service",
    description="AI pipeline for StoryVerse — OpenAI GPT-4o + TTS",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:4000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize OpenAI client (used for everything)
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY", ""))
MODEL = "gpt-4o"          # main reasoning model
MODEL_FAST = "gpt-4o-mini"  # cheaper model for lightweight tasks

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

class VoiceRecommendRequest(BaseModel):
    message: str
    history: Optional[List[dict]] = []

class SpeakRequest(BaseModel):
    text: str
    voice: Optional[str] = "alloy"  # alloy | echo | fable | onyx | nova | shimmer

# ─── Health ──────────────────────────────────────────────────────────────────

@app.get("/health")
async def health():
    return {
        "status": "ok",
        "service": "storyverse-ai",
        "model": MODEL,
        "openai_configured": bool(os.getenv("OPENAI_API_KEY"))
    }

# ─── Edge Generation ─────────────────────────────────────────────────────────

@app.post("/ai/generate-edges")
async def generate_edges(req: GenerateEdgesRequest):
    """Generate relationship between two stories using OpenAI."""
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
        response = client.chat.completions.create(
            model=MODEL_FAST,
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
        response = client.chat.completions.create(
            model=MODEL_FAST,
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
    for msg in (req.history or [])[-6:]:
        messages.append(msg)
    messages.append({"role": "user", "content": req.message})

    try:
        response = client.chat.completions.create(
            model=MODEL,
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
        response = client.chat.completions.create(
            model=MODEL,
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

# ─── Voice Recommend ──────────────────────────────────────────────────────────

@app.post("/ai/voice-recommend")
async def voice_recommend(req: VoiceRecommendRequest):
    """
    Takes a natural language mood/intent message from the user.
    Returns: spoken AI response + genre to navigate to + action.
    """
    VALID_GENRES = ["Thriller", "Romance", "Fantasy", "Mystery", "Drama", "Horror"]

    system_prompt = """You are StoryVerse — a warm, enthusiastic voice assistant for an audiobook discovery platform.

When a user tells you their mood or what kind of story they want, you:
1. Understand their emotional state or genre preference
2. Map it to ONE of: Thriller, Romance, Fantasy, Mystery, Drama, Horror
3. Give a short, warm, conversational spoken response (2 sentences max)
4. Tell them you're taking them to the right section of the Story Map

Mood mappings:
- happy, fun, light → Romance or Fantasy
- sad, emotional, crying, feels → Drama or Romance
- scared, horror, dark, creepy → Horror
- thriller, suspense, edge of seat, crime → Thriller
- magical, adventure, epic, dragons → Fantasy
- mystery, detective, whodunit, puzzle → Mystery
- romantic, love, heartbreak → Romance
- bored, anything → pick the most interesting based on context

Response must be ONLY valid JSON:
{
  "response": "Your warm, enthusiastic 1-2 sentence spoken reply. End with something like 'Let me take you there now!'",
  "genre": "Exactly one of: Thriller, Romance, Fantasy, Mystery, Drama, Horror",
  "mood": "The detected mood in 1-2 words",
  "action": "navigate_genre"
}"""

    messages = [{"role": "system", "content": system_prompt}]
    for msg in (req.history or [])[-4:]:
        messages.append(msg)
    messages.append({"role": "user", "content": req.message})

    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=messages,
            temperature=0.7,
            max_tokens=300,
            response_format={"type": "json_object"}
        )
        result = json.loads(response.choices[0].message.content)
        if result.get("genre") not in VALID_GENRES:
            result["genre"] = "Thriller"
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ─── Text-to-Speech (OpenAI TTS) ──────────────────────────────────────────────

@app.post("/ai/speak")
async def speak(req: SpeakRequest):
    """
    Converts text to speech using OpenAI TTS (tts-1 model, alloy voice).
    Returns base64-encoded mp3 audio.
    """
    try:
        audio_response = client.audio.speech.create(
            model="tts-1",
            voice=req.voice,
            input=req.text[:4096],
            response_format="mp3"
        )
        audio_bytes = audio_response.read()
        audio_b64 = base64.b64encode(audio_bytes).decode("utf-8")
        return {
            "success": True,
            "data": {
                "audio_b64": audio_b64,
                "format": "mp3",
                "voice": req.voice
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
