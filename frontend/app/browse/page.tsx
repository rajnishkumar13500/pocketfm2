'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { graphApi, GENRE_CONFIG, MOCK_STORIES } from '@/lib/api';
import PageShell from '@/components/layout/PageShell';
import StoryCard from '@/components/home/StoryCard';

const GENRES = ['All', 'Thriller', 'Romance', 'Fantasy', 'Mystery', 'Drama', 'Horror'];
const SORTS = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'recent', label: 'Newest' },
  { value: 'episodes', label: 'Most Episodes' },
];

export default function BrowsePage() {
  const searchParams = useSearchParams();
  const [selectedGenre, setSelectedGenre] = useState(searchParams.get('genre') || 'All');
  const [sort, setSort] = useState('rating');
  const [query, setQuery] = useState('');

  const { data: allStories } = useQuery({
    queryKey: ['browse-all'],
    queryFn: () => graphApi.getFeaturedStories().then(() => graphApi.getAllStories(1)),
    staleTime: 60_000,
  });

  const base = allStories?.length ? allStories : MOCK_STORIES;

  const filtered = base
    .filter((s) => selectedGenre === 'All' || s.genre === selectedGenre)
    .filter((s) => !query || s.title.toLowerCase().includes(query.toLowerCase()) || s.synopsis.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'recent') return b.year - a.year;
      if (sort === 'episodes') return b.episodeCount - a.episodeCount;
      return 0;
    });

  return (
    <PageShell>
      <div style={{ padding: '40px 48px' }}>
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 32 }}
        >
          <h1 style={{
            fontFamily: 'Outfit, sans-serif', fontSize: 36, fontWeight: 900,
            color: '#fff', letterSpacing: '-0.5px', marginBottom: 8,
          }}>
            Browse Stories
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>
            {filtered.length} stories across {GENRES.length - 1} genres
          </p>
        </motion.div>

        {/* Controls bar */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 28, flexWrap: 'wrap' }}>
          {/* Search */}
          <div style={{
            flex: 1, minWidth: 200, maxWidth: 360,
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 16px', borderRadius: 14,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <Search size={14} color="rgba(255,255,255,0.35)" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stories, genres, themes…"
              style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                fontSize: 13, color: '#fff',
              }}
            />
            {query && (
              <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.35)' }}>
                <X size={12} />
              </button>
            )}
          </div>

          {/* Sort */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <SlidersHorizontal size={13} color="rgba(255,255,255,0.35)" />
            {SORTS.map(({ value, label }) => (
              <motion.button
                key={value}
                onClick={() => setSort(value)}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                style={{
                  padding: '6px 14px', borderRadius: 10,
                  fontSize: 11, fontWeight: 600, cursor: 'pointer',
                  background: sort === value ? 'rgba(168,85,247,0.2)' : 'rgba(255,255,255,0.04)',
                  color: sort === value ? '#a855f7' : 'rgba(255,255,255,0.45)',
                  border: sort === value ? '1px solid rgba(168,85,247,0.4)' : '1px solid rgba(255,255,255,0.07)',
                  transition: 'all 0.2s',
                }}
              >
                {label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Genre pills */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
          {GENRES.map((g) => {
            const cfg = g !== 'All' ? GENRE_CONFIG[g] : null;
            const active = selectedGenre === g;
            return (
              <motion.button
                key={g}
                onClick={() => setSelectedGenre(g)}
                whileHover={{ scale: 1.07, y: -1 }} whileTap={{ scale: 0.95 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '7px 16px', borderRadius: 20,
                  fontSize: 12, fontWeight: 700, cursor: 'pointer',
                  background: active
                    ? cfg ? cfg.bg : 'rgba(168,85,247,0.2)'
                    : 'rgba(255,255,255,0.04)',
                  color: active
                    ? cfg ? cfg.color : '#a855f7'
                    : 'rgba(255,255,255,0.5)',
                  border: active
                    ? `1px solid ${cfg ? cfg.color : '#a855f7'}55`
                    : '1px solid rgba(255,255,255,0.07)',
                  boxShadow: active ? `0 0 16px ${cfg ? cfg.color : '#a855f7'}25` : 'none',
                  transition: 'all 0.2s',
                }}
              >
                {cfg && <span>{cfg.emoji}</span>}
                {g === 'All' && <span>🌌</span>}
                {g}
              </motion.button>
            );
          })}
        </div>

        {/* Results grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'rgba(255,255,255,0.25)' }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 16, fontWeight: 600 }}>No stories found</div>
            <div style={{ fontSize: 13, marginTop: 6 }}>Try different filters or search terms</div>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: 24,
          }}>
            {filtered.map((story, i) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.5) }}
              >
                <StoryCard story={story} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}
