'use client';

import { motion } from 'framer-motion';
import { Star, Headphones, Clock, BookmarkCheck, Map, Settings, TrendingUp, Heart } from 'lucide-react';
import Link from 'next/link';
import { GENRE_CONFIG, MOCK_STORIES } from '@/lib/api';
import { useStore } from '@/lib/store';
import PageShell from '@/components/layout/PageShell';

const TASTE_GENRES = ['Fantasy', 'Thriller', 'Romance'];
const LISTENING_STATS = [
  { label: 'Stories Listened', value: '47', icon: Headphones, color: '#a855f7' },
  { label: 'Hours Spent', value: '128', icon: Clock, color: '#06b6d4' },
  { label: 'Bookmarks', value: '12', icon: BookmarkCheck, color: '#f59e0b' },
  { label: 'Avg Rating', value: '4.6', icon: Star, color: '#10b981' },
];

export default function ProfilePage() {
  const { bookmarks } = useStore();

  return (
    <PageShell>
      <div style={{ padding: '40px 48px', maxWidth: 900, margin: '0 auto' }}>
        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 28, marginBottom: 48,
            padding: 32, borderRadius: 24,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Avatar */}
          <div style={{
            width: 80, height: 80, borderRadius: 20,
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32, fontWeight: 900, color: '#fff',
            boxShadow: '0 8px 32px rgba(124,58,237,0.4)',
            flexShrink: 0,
          }}>
            R
          </div>

          <div style={{ flex: 1 }}>
            <h1 style={{
              fontFamily: 'Outfit, sans-serif', fontSize: 28, fontWeight: 900,
              color: '#fff', marginBottom: 4, letterSpacing: '-0.3px',
            }}>
              Rajnish Kumar
            </h1>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 12 }}>
              Member since July 2024 · Premium Listener
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              {TASTE_GENRES.map((g) => {
                const cfg = GENRE_CONFIG[g];
                return (
                  <span key={g} style={{
                    padding: '4px 12px', borderRadius: 8,
                    background: cfg.bg, border: `1px solid ${cfg.color}40`,
                    fontSize: 11, fontWeight: 700, color: cfg.color,
                  }}>
                    {cfg.emoji} {g}
                  </span>
                );
              })}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 7,
              padding: '9px 18px', borderRadius: 12,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.5)',
              cursor: 'pointer',
            }}
          >
            <Settings size={13} /> Settings
          </motion.button>
        </motion.div>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 40 }}>
          {LISTENING_STATS.map(({ label, value, icon: Icon, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              style={{
                padding: 20, borderRadius: 18,
                background: `${color}0a`,
                border: `1px solid ${color}25`,
                textAlign: 'center',
              }}
            >
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: `${color}20`, border: `1px solid ${color}40`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 12px',
              }}>
                <Icon size={18} color={color} />
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#fff', fontFamily: 'Outfit, sans-serif', marginBottom: 4 }}>
                {value}
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>
                {label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Taste profile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            padding: 28, borderRadius: 22,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
            marginBottom: 24,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <Heart size={18} color="#f472b6" />
            <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: 18, fontWeight: 800, color: '#fff' }}>
              Your Taste Profile
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {Object.entries(GENRE_CONFIG).map(([genre, cfg], i) => {
              const pct = [82, 67, 45, 38, 28, 22][i] || 20;
              return (
                <div key={genre} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 90, fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.55)' }}>
                    {cfg.emoji} {genre}
                  </div>
                  <div style={{ flex: 1, height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: 'easeOut' }}
                      style={{
                        height: '100%', borderRadius: 3,
                        background: `linear-gradient(90deg, ${cfg.color}, ${cfg.color}80)`,
                        boxShadow: `0 0 8px ${cfg.color}60`,
                      }}
                    />
                  </div>
                  <div style={{ width: 35, textAlign: 'right', fontSize: 12, fontWeight: 700, color: cfg.color }}>
                    {pct}%
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Discover CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{
            padding: 24, borderRadius: 20,
            background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.08))',
            border: '1px solid rgba(168,85,247,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 4 }}>
              🗺️ Explore Your Story Map
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
              See how your favorite stories connect in the AI knowledge graph
            </div>
          </div>
          <Link href="/discover" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 20px', borderRadius: 12,
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                border: 'none', cursor: 'pointer',
                fontSize: 13, fontWeight: 700, color: '#fff',
                flexShrink: 0,
              }}
            >
              <Map size={14} /> Open Map
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </PageShell>
  );
}
