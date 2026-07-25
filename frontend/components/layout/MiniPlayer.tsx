'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, Volume2, X, ChevronUp } from 'lucide-react';
import { useStore } from '@/lib/store';
import { GENRE_CONFIG } from '@/lib/api';
import Link from 'next/link';
import { useState } from 'react';

export default function MiniPlayer() {
  const { playing, togglePlay, stopPlaying, setProgress } = useStore();
  const [expanded, setExpanded] = useState(false);

  if (!playing) return null;

  const { story, progress, isPlaying } = playing;
  const cfg = GENRE_CONFIG[story.genre] || { color: '#a855f7', bg: 'rgba(168,85,247,0.15)', emoji: '📖' };

  return (
    <AnimatePresence>
      <motion.div
        key="mini-player"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 900,
          background: 'rgba(4,4,14,0.97)',
          borderTop: `1px solid ${cfg.color}30`,
          backdropFilter: 'blur(32px)',
          boxShadow: `0 -8px 40px rgba(0,0,0,0.6), 0 -2px 20px ${cfg.color}10`,
        }}
      >
        {/* Progress bar */}
        <div
          style={{ height: 2, background: 'rgba(255,255,255,0.06)', cursor: 'pointer', position: 'relative' }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setProgress((e.clientX - rect.left) / rect.width);
          }}
        >
          <motion.div
            style={{
              position: 'absolute', top: 0, left: 0, height: '100%',
              background: `linear-gradient(90deg, ${cfg.color}, #22d3ee)`,
              width: `${progress * 100}%`,
              boxShadow: `0 0 8px ${cfg.color}`,
            }}
            layout
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 20px', height: 64 }}>
          {/* Cover art */}
          <Link href={`/story/${story.id}`} style={{ textDecoration: 'none', flexShrink: 0 }}>
            <motion.div
              whileHover={{ scale: 1.06 }}
              style={{
                width: 44, height: 44, borderRadius: 10,
                background: story.coverGradient,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, boxShadow: `0 4px 16px ${cfg.color}30`,
                flexShrink: 0, overflow: 'hidden'
              }}
            >
              {story.imageUrl ? (
                <img src={story.imageUrl} alt={story.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                cfg.emoji
              )}
            </motion.div>
          </Link>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <Link href={`/story/${story.id}`} style={{ textDecoration: 'none' }}>
              <div style={{
                fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.92)',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {story.title}
              </div>
            </Link>
            <div style={{ fontSize: 11, color: cfg.color, fontWeight: 600, marginTop: 1 }}>
              {story.genre} · Ep. {playing.episodeIndex + 1}
            </div>
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <motion.button
              whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
              style={{ padding: 8, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.45)' }}
            >
              <SkipBack size={15} />
            </motion.button>

            <motion.button
              onClick={togglePlay}
              whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}
              style={{
                width: 38, height: 38, borderRadius: 10,
                background: `linear-gradient(135deg, ${cfg.color}, #7c3aed)`,
                border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', boxShadow: `0 4px 16px ${cfg.color}40`,
                flexShrink: 0,
              }}
            >
              {isPlaying ? <Pause size={16} fill="#fff" /> : <Play size={16} fill="#fff" />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
              style={{ padding: 8, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.45)' }}
            >
              <SkipForward size={15} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              style={{ padding: 8, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.35)' }}
              className="hide-xs"
            >
              <Volume2 size={14} />
            </motion.button>

            <motion.button
              onClick={stopPlaying}
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              style={{ padding: 8, borderRadius: 8, background: 'rgba(255,255,255,0.05)', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.35)', marginLeft: 4 }}
            >
              <X size={14} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
