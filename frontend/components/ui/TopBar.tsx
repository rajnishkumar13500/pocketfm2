'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Loader2, Star, RefreshCw, GitBranch } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { graphApi, GENRE_CONFIG } from '@/lib/api';

const GENRES = ['Thriller', 'Romance', 'Fantasy', 'Mystery', 'Drama', 'Horror'];

interface TopBarProps {
  onSearchSelect: (id: string) => void;
  nodeCount: number;
  edgeCount: number;
  isExpanding: boolean;
  selectedGenre: string | null;
  onGenreSelect: (g: string | null) => void;
  onResetView: () => void;
  focusedId?: string | null;
}

export default function TopBar({
  onSearchSelect,
  nodeCount,
  edgeCount,
  isExpanding,
  selectedGenre,
  onGenreSelect,
  onResetView,
  focusedId,
}: TopBarProps) {
  const [query, setQuery]       = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: searchResults, isFetching } = useQuery({
    queryKey: ['search', query],
    queryFn: () => graphApi.searchStories(query),
    enabled: query.trim().length >= 2,
    staleTime: 30_000,
  });

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  return (
    <div
      className="w-full pointer-events-none"
      style={{ padding: '14px 20px 0', display: 'flex', flexDirection: 'column', gap: 10 }}
    >
      {/* ─ Row 1: Brand + Stats + Search ─────────────────────────────────── */}
      <div className="flex items-center gap-3 pointer-events-auto">

        {/* Brand */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <motion.div
            className="flex items-center gap-2.5 flex-shrink-0"
            style={{
              padding: '8px 16px 8px 12px',
              borderRadius: 18,
              background: 'rgba(4,4,14,0.96)',
              border: '1px solid rgba(255,255,255,0.10)',
              backdropFilter: 'blur(24px)',
            }}
            whileHover={{ scale: 1.03 }}
            role="button"
            title="Return to Home"
          >
            <span style={{ fontSize: 20 }}>🌌</span>
            <span
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 900,
                fontSize: 17,
                background: 'linear-gradient(135deg, #a855f7, #22d3ee)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.5px',
              }}
            >
              StoryVerse
            </span>
          </motion.div>
        </Link>

        {/* Stats bubble */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 14px',
            borderRadius: 14,
            background: 'rgba(4,4,14,0.92)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 10,
            color: 'rgba(255,255,255,0.4)',
            flexShrink: 0,
          }}
        >
          <GitBranch size={10} style={{ color: '#a855f7' }} />
          <span style={{ color: '#a855f7', fontWeight: 700 }}>{nodeCount}</span>
          <span>stories</span>
          <span style={{ opacity: 0.3 }}>·</span>
          <span style={{ color: '#22d3ee', fontWeight: 700 }}>{edgeCount}</span>
          <span>links</span>
        </div>

        {/* Status indicator */}
        <AnimatePresence>
          {(selectedGenre || focusedId) && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.35 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                padding: '5px 12px',
                borderRadius: 12,
                background: selectedGenre
                  ? `${GENRE_CONFIG[selectedGenre]?.color}18`
                  : 'rgba(168,85,247,0.12)',
                border: `1px solid ${selectedGenre ? GENRE_CONFIG[selectedGenre]?.color : '#a855f7'}40`,
                backdropFilter: 'blur(16px)',
                fontSize: 11,
                fontWeight: 700,
                color: selectedGenre ? GENRE_CONFIG[selectedGenre]?.color : '#a855f7',
                flexShrink: 0,
              }}
            >
              <span>{selectedGenre ? GENRE_CONFIG[selectedGenre]?.emoji : '🔮'}</span>
              <span>{selectedGenre ? `${selectedGenre} Filter` : 'Focus Mode'}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Reset Button */}
        <motion.button
          onClick={onResetView}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '7px 14px',
            borderRadius: 14,
            background: 'rgba(4,4,14,0.92)',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
            color: 'rgba(255,255,255,0.55)',
            fontSize: 11,
            fontWeight: 600,
            cursor: 'pointer',
            flexShrink: 0,
          }}
          whileHover={{ scale: 1.05, borderColor: 'rgba(168,85,247,0.5)', color: '#fff' }}
          whileTap={{ scale: 0.95 }}
        >
          <RefreshCw size={11} />
          <span>Galaxy View</span>
        </motion.button>

        {/* Search */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <AnimatePresence mode="wait">
            {searchOpen ? (
              <motion.div
                key="open"
                initial={{ width: 40, opacity: 0.6 }}
                animate={{ width: 280, opacity: 1 }}
                exit={{ width: 40, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 14px',
                  borderRadius: 18,
                  overflow: 'hidden',
                  background: 'rgba(4,4,14,0.97)',
                  border: '1px solid rgba(168,85,247,0.55)',
                  backdropFilter: 'blur(28px)',
                  boxShadow: '0 0 28px rgba(168,85,247,0.18)',
                }}
              >
                {isFetching
                  ? <Loader2 size={14} style={{ color: '#a855f7', flexShrink: 0, animation: 'spin 0.8s linear infinite' }} />
                  : <Search size={14} style={{ color: '#a855f7', flexShrink: 0 }} />
                }
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search the galaxy…"
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    fontSize: 13,
                    color: '#fff',
                    minWidth: 0,
                  }}
                />
                <button
                  onClick={() => { setSearchOpen(false); setQuery(''); }}
                  style={{
                    flexShrink: 0,
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(255,255,255,0.08)',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <X size={10} style={{ color: 'rgba(255,255,255,0.5)' }} />
                </button>
              </motion.div>
            ) : (
              <motion.button
                key="closed"
                onClick={() => setSearchOpen(true)}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(4,4,14,0.92)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(20px)',
                  cursor: 'pointer',
                }}
                whileHover={{ scale: 1.1, borderColor: 'rgba(168,85,247,0.5)' }}
                whileTap={{ scale: 0.92 }}
              >
                <Search size={15} style={{ color: 'rgba(255,255,255,0.6)' }} />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Search dropdown */}
          <AnimatePresence>
            {searchOpen && query.length >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 6, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  width: 300,
                  borderRadius: 18,
                  overflow: 'hidden',
                  background: 'rgba(4,4,14,0.98)',
                  border: '1px solid rgba(168,85,247,0.35)',
                  backdropFilter: 'blur(36px)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
                  zIndex: 9999,
                }}
              >
                {isFetching ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '24px 0', color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
                    <Loader2 size={14} style={{ color: '#a855f7' }} />
                    Searching the universe…
                  </div>
                ) : !searchResults?.nodes.length ? (
                  <div style={{ textAlign: 'center', padding: '32px 0', color: 'rgba(255,255,255,0.25)', fontSize: 13 }}>No stories found</div>
                ) : (
                  <div style={{ maxHeight: 300, overflowY: 'auto', padding: 8 }}>
                    {searchResults.nodes.map((s) => {
                      const cfg = GENRE_CONFIG[s.genre] || { color: '#7c3aed', bg: 'rgba(124,58,237,0.15)', emoji: '📖' };
                      return (
                        <button
                          key={s.id}
                          onClick={() => { onSearchSelect(s.id); setSearchOpen(false); setQuery(''); }}
                          style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            padding: '10px 12px',
                            borderRadius: 12,
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            textAlign: 'left',
                            transition: 'background 0.15s',
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                        >
                          <div style={{ width: 34, height: 34, borderRadius: 10, background: cfg.bg, border: `1px solid ${cfg.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
                            {cfg.emoji}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.9)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.title}</div>
                            <div style={{ fontSize: 10, color: cfg.color, fontWeight: 600 }}>{s.genre}</div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, color: '#f59e0b', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, flexShrink: 0 }}>
                            <Star size={9} fill="currentColor" />
                            {s.rating?.toFixed(1)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ─ Row 2: Genre Filter Pills ──────────────────────────────────────── */}
      <div
        className="pointer-events-auto"
        style={{ display: 'flex', alignItems: 'center', gap: 8 }}
      >
        {/* All pill */}
        <motion.button
          onClick={() => onGenreSelect(null)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            padding: '5px 14px',
            borderRadius: 20,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.02em',
            cursor: 'pointer',
            flexShrink: 0,
            background: !selectedGenre ? 'rgba(168,85,247,0.2)' : 'rgba(4,4,14,0.9)',
            color: !selectedGenre ? '#a855f7' : 'rgba(255,255,255,0.45)',
            border: !selectedGenre ? '1px solid rgba(168,85,247,0.55)' : '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
            boxShadow: !selectedGenre ? '0 0 16px rgba(168,85,247,0.2)' : 'none',
          }}
          whileHover={{ scale: 1.06, y: -1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>🌌</span>
          <span>All</span>
        </motion.button>

        {/* Divider */}
        <div style={{ width: 1, height: 22, background: 'rgba(255,255,255,0.08)', flexShrink: 0 }} />

        {/* Genre pills */}
        {GENRES.map((g) => {
          const cfg = GENRE_CONFIG[g] || { color: '#7c3aed', bg: 'rgba(124,58,237,0.15)', emoji: '📖' };
          const active = selectedGenre === g;
          return (
            <motion.button
              key={g}
              onClick={() => onGenreSelect(active ? null : g)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                padding: '5px 14px',
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.02em',
                cursor: 'pointer',
                flexShrink: 0,
                background: active ? cfg.bg : 'rgba(4,4,14,0.9)',
                color: active ? cfg.color : 'rgba(255,255,255,0.5)',
                border: active ? `1px solid ${cfg.color}55` : '1px solid rgba(255,255,255,0.07)',
                backdropFilter: 'blur(20px)',
                boxShadow: active ? `0 0 16px ${cfg.color}25, 0 4px 20px rgba(0,0,0,0.4)` : '0 2px 10px rgba(0,0,0,0.3)',
                transition: 'background 0.25s, color 0.25s, border 0.25s, box-shadow 0.25s',
              }}
              whileHover={{ scale: 1.07, y: -1.5 }}
              whileTap={{ scale: 0.94 }}
            >
              <span>{cfg.emoji}</span>
              <span>{g}</span>
              {active && (
                <motion.div
                  layoutId="genre-active-dot"
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: cfg.color }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
