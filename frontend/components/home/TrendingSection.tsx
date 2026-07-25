'use client';

import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { StoryNode } from '@/lib/api';
import StoryCard from './StoryCard';

interface TrendingSectionProps {
  stories: StoryNode[];
}

export default function TrendingSection({ stories }: TrendingSectionProps) {
  if (!stories.length) return null;

  return (
    <section style={{ padding: '32px 48px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(245,158,11,0.4)',
        }}>
          <TrendingUp size={18} color="white" />
        </div>
        <div>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontSize: 22, fontWeight: 800,
            color: 'rgba(255,255,255,0.92)', letterSpacing: '-0.3px',
          }}>
            Trending Now
          </h2>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>
            Top stories by rating across all genres
          </p>
        </div>
      </div>

      {/* Two-column layout: big card + list */}
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 32 }}>
        {/* Featured large card */}
        {stories[0] && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ marginBottom: 8 }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '3px 10px', borderRadius: 6,
                background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)',
                fontSize: 11, fontWeight: 700, color: '#f59e0b', marginBottom: 10,
              }}>
                🔥 #1 Trending
              </div>
            </div>
            <StoryCard story={stories[0]} variant="large" />
          </motion.div>
        )}

        {/* Rankings list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingTop: 44 }}>
          {stories.slice(1, 9).map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
            >
              <StoryCard story={story} variant="horizontal" showRank={i + 2} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
