'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, X, Volume2, ChevronRight, Sparkles } from 'lucide-react';
import { useVoiceChat, VoiceMessage } from './useVoiceChat';

const GENRE_COLORS: Record<string, string> = {
  Thriller: '#e94560',
  Romance:  '#f472b6',
  Fantasy:  '#a855f7',
  Mystery:  '#6366f1',
  Drama:    '#f59e0b',
  Horror:   '#10b981',
};

const GENRE_EMOJI: Record<string, string> = {
  Thriller: '🔪', Romance: '💕', Fantasy: '⚔️',
  Mystery: '🔍', Drama: '🎭', Horror: '👻',
};

const SUGGESTIONS = [
  "I'm in the mood for something scary",
  "I want a romantic story",
  "Give me a thriller with suspense",
  "Something emotional and deep",
  "A magical fantasy adventure",
  "A mystery I can't predict",
];

export default function VoiceAssistant() {
  const [open, setOpen]             = useState(false);
  const [suggestion, setSuggestion] = useState(SUGGESTIONS[0]);
  const messagesEndRef              = useRef<HTMLDivElement>(null);

  const {
    state, transcript, messages, lastResult, error,
    startListening, stopListening, stopAudio, clearMessages,
  } = useVoiceChat();

  // Rotate suggestions
  useEffect(() => {
    const t = setInterval(() => {
      setSuggestion(SUGGESTIONS[Math.floor(Math.random() * SUGGESTIONS.length)]);
    }, 3500);
    return () => clearInterval(t);
  }, []);

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Stop everything on close
  const handleClose = () => {
    stopAudio();
    setOpen(false);
  };

  const handleMicClick = () => {
    if (state === 'listening') stopListening();
    else if (state === 'idle') startListening();
    else if (state === 'speaking') stopAudio();
  };

  const accentColor = lastResult?.genre
    ? GENRE_COLORS[lastResult.genre] || '#7c3aed'
    : '#7c3aed';

  const isActive = state !== 'idle';

  return (
    <>
      {/* ── Floating Trigger Button ─────────────────────────────────────────── */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        style={{
          position: 'fixed',
          bottom: 28,
          right: 28,
          zIndex: 9998,
          width: 56,
          height: 56,
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: open
            ? 'rgba(30,10,60,0.98)'
            : 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
          boxShadow: open
            ? `0 0 0 2px ${accentColor}60, 0 8px 32px rgba(124,58,237,0.4)`
            : '0 0 0 2px rgba(168,85,247,0.4), 0 8px 32px rgba(124,58,237,0.5)',
        }}
        aria-label="Voice Assistant"
      >
        {/* Pulse ring when listening */}
        {state === 'listening' && (
          <>
            <motion.div
              style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '2px solid #a855f7' }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            <motion.div
              style={{ position: 'absolute', inset: -10, borderRadius: '50%', border: '1px solid #a855f7' }}
              animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: 0.3 }}
            />
          </>
        )}

        {/* Glow when speaking */}
        {state === 'speaking' && (
          <motion.div
            style={{ position: 'absolute', inset: -8, borderRadius: '50%', background: `${accentColor}30` }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        )}

        {open
          ? <X size={20} color="rgba(255,255,255,0.7)" />
          : <Mic size={22} color="#fff" />
        }
      </motion.button>

      {/* ── Voice Panel ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="voice-panel"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            style={{
              position: 'fixed',
              bottom: 96,
              right: 20,
              zIndex: 9997,
              width: 360,
              maxHeight: 560,
              borderRadius: 24,
              background: 'rgba(8,5,20,0.97)',
              border: `1px solid ${accentColor}40`,
              boxShadow: `0 0 60px ${accentColor}18, 0 24px 80px rgba(0,0,0,0.7)`,
              backdropFilter: 'blur(40px)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div style={{
              padding: '16px 20px 12px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexShrink: 0,
            }}>
              <motion.div
                animate={state === 'speaking' ? { rotate: [0, 10, -10, 0] } : {}}
                transition={{ repeat: Infinity, duration: 0.5 }}
              >
                <Sparkles size={16} color={accentColor} />
              </motion.div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'Outfit, sans-serif' }}>
                  StoryVerse Voice
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
                  {state === 'idle'      && 'Tell me your mood'}
                  {state === 'listening' && '🎙 Listening...'}
                  {state === 'processing'&& '✨ Finding your story...'}
                  {state === 'speaking'  && '🔊 Speaking...'}
                </div>
              </div>
              {messages.length > 0 && (
                <button
                  onClick={clearMessages}
                  style={{ marginLeft: 'auto', fontSize: 10, color: 'rgba(255,255,255,0.3)',
                    background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px',
                    borderRadius: 8, fontWeight: 600 }}
                >
                  Clear
                </button>
              )}
            </div>

            {/* Messages area */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>

              {/* Empty state */}
              {messages.length === 0 && state === 'idle' && (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <motion.div
                    style={{ fontSize: 40, marginBottom: 12 }}
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  >
                    🎙️
                  </motion.div>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, lineHeight: 1.5, marginBottom: 16 }}>
                    Tap the mic and tell me what you're in the mood for
                  </p>
                  {/* Rotating suggestion */}
                  <motion.div
                    key={suggestion}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      padding: '8px 14px', borderRadius: 20,
                      background: 'rgba(124,58,237,0.15)',
                      border: '1px solid rgba(124,58,237,0.3)',
                      color: 'rgba(255,255,255,0.6)', fontSize: 12,
                      fontStyle: 'italic',
                    }}
                  >
                    <ChevronRight size={12} color="#a855f7" />
                    {suggestion}
                  </motion.div>
                </div>
              )}

              {/* Live transcript while listening */}
              {state === 'listening' && transcript && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '80%',
                    padding: '10px 14px',
                    borderRadius: '18px 18px 4px 18px',
                    background: 'rgba(124,58,237,0.25)',
                    border: '1px solid rgba(124,58,237,0.4)',
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: 13,
                    fontStyle: 'italic',
                  }}
                >
                  {transcript}
                </motion.div>
              )}

              {/* Processing indicator */}
              {state === 'processing' && (
                <div style={{ display: 'flex', justifyContent: 'flex-start', padding: '4px 0' }}>
                  <div style={{
                    display: 'flex', gap: 5, padding: '12px 16px', borderRadius: '18px 18px 18px 4px',
                    background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
                  }}>
                    {[0, 1, 2].map(i => (
                      <motion.div key={i}
                        style={{ width: 6, height: 6, borderRadius: '50%', background: accentColor }}
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Conversation messages */}
              {messages.map((msg, i) => (
                <MessageBubble key={i} msg={msg} accentColor={accentColor} />
              ))}

              {/* Genre navigation result */}
              {lastResult && state === 'idle' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 16,
                    background: `${accentColor}15`,
                    border: `1px solid ${accentColor}40`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <span style={{ fontSize: 22 }}>{GENRE_EMOJI[lastResult.genre] || '📖'}</span>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: accentColor, letterSpacing: 1, textTransform: 'uppercase' }}>
                      Navigated to {lastResult.genre}
                    </div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>
                      Mood detected: {lastResult.mood}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Error */}
              {error && (
                <div style={{ padding: '10px 14px', borderRadius: 12, background: 'rgba(239,68,68,0.1)',
                  border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', fontSize: 12 }}>
                  ⚠️ {error}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Mic control */}
            <div style={{
              padding: '14px 20px 18px',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              flexShrink: 0,
            }}>
              <motion.button
                onClick={handleMicClick}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                disabled={state === 'processing'}
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  border: 'none',
                  cursor: state === 'processing' ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: state === 'listening'
                    ? 'linear-gradient(135deg, #e94560, #7c3aed)'
                    : state === 'speaking'
                    ? `linear-gradient(135deg, ${accentColor}, #7c3aed)`
                    : state === 'processing'
                    ? 'rgba(255,255,255,0.06)'
                    : 'linear-gradient(135deg, #7c3aed, #a855f7)',
                  boxShadow: state === 'listening'
                    ? '0 0 0 3px rgba(233,69,96,0.4), 0 8px 24px rgba(233,69,96,0.3)'
                    : `0 0 0 2px ${accentColor}40, 0 8px 24px rgba(124,58,237,0.3)`,
                  opacity: state === 'processing' ? 0.5 : 1,
                  position: 'relative',
                }}
              >
                {/* Ripple rings when listening */}
                {state === 'listening' && (
                  <>
                    <motion.div style={{ position: 'absolute', inset: -6, borderRadius: '50%', border: '2px solid #e94560' }}
                      animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 1.2, repeat: Infinity }} />
                    <motion.div style={{ position: 'absolute', inset: -14, borderRadius: '50%', border: '1px solid #a855f7' }}
                      animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }} />
                  </>
                )}
                {state === 'listening' ? <MicOff size={26} color="#fff" /> :
                 state === 'speaking'  ? <Volume2 size={24} color="#fff" /> :
                                         <Mic size={26} color="#fff" />}
              </motion.button>

              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', textAlign: 'center' }}>
                {state === 'listening'  && 'Tap to send · auto-stops in 8s'}
                {state === 'speaking'   && 'Tap to stop audio'}
                {state === 'processing' && 'Finding your perfect story...'}
                {state === 'idle'       && 'Tap mic and speak your mood'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ── Message bubble sub-component ──────────────────────────────────────────────
function MessageBubble({ msg, accentColor }: { msg: VoiceMessage; accentColor: string }) {
  const isUser = msg.role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        alignSelf: isUser ? 'flex-end' : 'flex-start',
        maxWidth: '85%',
        padding: '10px 14px',
        borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
        background: isUser
          ? 'rgba(124,58,237,0.28)'
          : 'rgba(255,255,255,0.06)',
        border: isUser
          ? '1px solid rgba(124,58,237,0.45)'
          : `1px solid ${accentColor}25`,
        color: 'rgba(255,255,255,0.88)',
        fontSize: 13,
        lineHeight: 1.5,
      }}
    >
      {!isUser && (
        <div style={{ fontSize: 10, fontWeight: 700, color: accentColor,
          letterSpacing: 1, marginBottom: 4, textTransform: 'uppercase' }}>
          StoryVerse AI
        </div>
      )}
      {msg.content}
    </motion.div>
  );
}
