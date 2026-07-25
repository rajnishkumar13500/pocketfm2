'use client';

import { useState, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';

const AI_URL = process.env.NEXT_PUBLIC_AI_SERVICE_URL || 'http://localhost:8000';

export type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking';

export interface VoiceMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface VoiceResult {
  response: string;
  genre: string;
  mood: string;
  action: string;
}

// Genre config for navigation
const GENRE_COLORS: Record<string, string> = {
  Thriller: '#e94560',
  Romance:  '#f472b6',
  Fantasy:  '#a855f7',
  Mystery:  '#6366f1',
  Drama:    '#f59e0b',
  Horror:   '#10b981',
};

export function useVoiceChat() {
  const router = useRouter();
  const [state, setState]             = useState<VoiceState>('idle');
  const [transcript, setTranscript]   = useState('');
  const [messages, setMessages]       = useState<VoiceMessage[]>([]);
  const [lastResult, setLastResult]   = useState<VoiceResult | null>(null);
  const [error, setError]             = useState<string | null>(null);

  const recognitionRef  = useRef<any>(null);
  const audioRef        = useRef<HTMLAudioElement | null>(null);
  const historyRef      = useRef<Array<{ role: string; content: string }>>([]);

  // ── Start listening via Web Speech API ────────────────────────────────────
  const startListening = useCallback(() => {
    if (state !== 'idle') return;
    setError(null);
    setTranscript('');

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError('Speech recognition is not supported in this browser. Try Chrome.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous     = false;
    recognition.interimResults = true;
    recognition.lang           = 'en-US';
    recognitionRef.current     = recognition;

    recognition.onstart = () => setState('listening');

    recognition.onresult = (event: any) => {
      const interim = Array.from(event.results)
        .map((r: any) => r[0].transcript)
        .join('');
      setTranscript(interim);
    };

    recognition.onend = () => {
      // Final transcript is the last value of `transcript` — captured by onresult
      // Use a ref trick: finalTranscript is set by onresult
    };

    recognition.onerror = (event: any) => {
      setState('idle');
      if (event.error !== 'no-speech') {
        setError(`Mic error: ${event.error}`);
      }
    };

    // Auto-stop after 8 seconds
    setTimeout(() => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    }, 8000);

    recognition.start();
  }, [state]);

  // ── Stop listening and process ─────────────────────────────────────────────
  const stopListening = useCallback(async () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    const userText = transcript.trim();
    if (!userText) {
      setState('idle');
      return;
    }

    // Add to messages
    const userMsg: VoiceMessage = { role: 'user', content: userText };
    setMessages(prev => [...prev, userMsg]);
    historyRef.current = [...historyRef.current, { role: 'user', content: userText }];

    setState('processing');

    try {
      // 1. Get AI recommendation
      const recRes = await fetch(`${AI_URL}/ai/voice-recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: historyRef.current.slice(-6),
        }),
      });

      if (!recRes.ok) throw new Error('AI service unavailable');
      const recData = await recRes.json();
      const result: VoiceResult = recData.data;
      setLastResult(result);

      // Add assistant message
      const assistantMsg: VoiceMessage = { role: 'assistant', content: result.response };
      setMessages(prev => [...prev, assistantMsg]);
      historyRef.current = [...historyRef.current, { role: 'assistant', content: result.response }];

      // 2. Convert response to speech
      setState('speaking');
      await speakText(result.response);

      // 3. Navigate to discover page with genre
      setState('idle');
      if (result.action === 'navigate_genre' && result.genre) {
        const onDiscover = window.location.pathname === '/discover';
        if (onDiscover) {
          // Already on the map — fire a custom event that GraphCanvas listens to
          window.dispatchEvent(new CustomEvent('voice-navigate-genre', { detail: result.genre }));
        } else {
          // Navigate to discover page with URL params (first visit)
          router.push(`/discover?genre=${encodeURIComponent(result.genre)}&focus=true`);
        }
      }

    } catch (err: any) {
      setState('idle');
      setError(err.message || 'Something went wrong');
    }
  }, [transcript, router]);

  // ── Speak text via OpenAI TTS ──────────────────────────────────────────────
  const speakText = useCallback(async (text: string) => {
    try {
      const res = await fetch(`${AI_URL}/ai/speak`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voice: 'alloy' }),
      });

      if (!res.ok) throw new Error('TTS failed');
      const data = await res.json();
      const audioB64 = data.data?.audio_b64;
      if (!audioB64) return;

      // Play base64 mp3
      const audioSrc = `data:audio/mp3;base64,${audioB64}`;
      const audio = new Audio(audioSrc);
      audioRef.current = audio;

      await new Promise<void>((resolve) => {
        audio.onended = () => resolve();
        audio.onerror = () => resolve();
        audio.play().catch(() => resolve());
      });
    } catch {
      // TTS failure is non-fatal — just skip audio
    }
  }, []);

  // ── Stop audio if playing ──────────────────────────────────────────────────
  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setState('idle');
  }, []);

  // ── Clear conversation ─────────────────────────────────────────────────────
  const clearMessages = useCallback(() => {
    setMessages([]);
    setLastResult(null);
    setTranscript('');
    setError(null);
    historyRef.current = [];
  }, []);

  return {
    state,
    transcript,
    messages,
    lastResult,
    error,
    genreColor: lastResult ? GENRE_COLORS[lastResult.genre] : null,
    startListening,
    stopListening,
    stopAudio,
    clearMessages,
  };
}
