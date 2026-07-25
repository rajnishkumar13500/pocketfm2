'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Loader2, Command } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { graphApi, StoryNode, GENRE_CONFIG } from '@/lib/api';

interface Props {
  onSearchSelect: (storyId: string) => void;
}

export default function SearchBar({ onSearchSelect }: Props) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut (Cmd+K / Ctrl+K / /)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const { data: results, isLoading } = useQuery({
    queryKey: ['search', query],
    queryFn: () => graphApi.searchStories(query),
    enabled: query.length >= 2,
    staleTime: 30_000,
  });

  const stories = results?.nodes ?? [];


  const handleSelect = (storyId: string) => {
    onSearchSelect(storyId);
    setOpen(false);
    setQuery('');
  };

  return (
    <div className="relative w-80">
      {/* Sleek Input Container */}
      <div
        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl transition-all duration-300"
        style={{
          background: 'rgba(13, 13, 26, 0.85)',
          border: `1px solid ${open ? 'var(--purple-light)' : 'rgba(255, 255, 255, 0.12)'}`,
          backdropFilter: 'blur(24px)',
          boxShadow: open
            ? '0 0 24px rgba(168, 85, 247, 0.25), inset 0 0 12px rgba(168, 85, 247, 0.1)'
            : '0 4px 20px rgba(0, 0, 0, 0.4)',
        }}
      >
        {isLoading ? (
          <Loader2 size={15} className="animate-spin flex-shrink-0 text-purple-400" />
        ) : (
          <Search size={15} className="flex-shrink-0 text-white/50" />
        )}

        <input
          ref={inputRef}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search stories, genres, moods..."
          className="flex-1 bg-transparent outline-none text-xs text-white placeholder:text-white/40 font-medium"
        />

        {query ? (
          <button
            onClick={() => { setQuery(''); setOpen(false); }}
            className="p-1 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors"
          >
            <X size={12} />
          </button>
        ) : (
          <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white/10 text-[9px] font-mono text-white/40 border border-white/10">
            <Command size={9} />
            <span>K</span>
          </div>
        )}
      </div>

      {/* Results Dropdown */}
      <AnimatePresence>
        {open && stories.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2.5 rounded-2xl overflow-hidden z-50 border border-white/10 shadow-2xl backdrop-blur-2xl"
            style={{
              background: 'rgba(13, 13, 26, 0.96)',
              maxHeight: '340px',
              overflowY: 'auto',
            }}
          >
            {stories.map((story) => {
              const genre = GENRE_CONFIG[story.genre] || { color: '#7c3aed', emoji: '📖' };
              return (
                <button
                  key={story.id}
                  onClick={() => handleSelect(story.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left transition-all hover:bg-purple-500/10 border-b border-white/5 last:border-0 group"
                >
                  <span style={{ fontSize: '20px' }}>{genre.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate group-hover:text-purple-300 transition-colors">
                      {story.title}
                    </p>
                    <p className="text-[10px] text-white/50 mt-0.5">
                      {story.genre} · <span className="text-amber-400">⭐ {story.rating?.toFixed(1)}</span> · {story.pacing}
                    </p>
                  </div>
                  <div
                    className="text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                    style={{ background: genre.color + '20', color: genre.color, border: `1px solid ${genre.color}40` }}
                  >
                    {story.episodeCount} eps
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop overlay for closing */}
      {open && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}
