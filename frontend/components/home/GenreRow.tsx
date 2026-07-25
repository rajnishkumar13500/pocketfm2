'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { StoryNode } from '@/lib/api';
import StoryCard from './StoryCard';

interface GenreRowProps {
  title: string;
  subtitle?: string;
  stories: StoryNode[];
  accentColor?: string;
  emoji?: string;
  browseLink?: string;
  cardVariant?: 'default' | 'large';
}

export default function GenreRow({
  title,
  subtitle,
  stories,
  accentColor = '#a855f7',
  emoji = '🎯',
  browseLink = '/browse',
  cardVariant = 'default',
}: GenreRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'right' ? 300 : -300, behavior: 'smooth' });
  };

  if (!stories.length) return null;

  return (
    <section style={{ padding: '32px 0' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 48px', marginBottom: 20,
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 22 }}>{emoji}</span>
            <h2 style={{
              fontFamily: 'Outfit, sans-serif', fontSize: 22, fontWeight: 800,
              color: 'rgba(255,255,255,0.92)', letterSpacing: '-0.3px',
            }}>
              {title}
            </h2>
          </div>
          {subtitle && (
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 4, marginLeft: 34 }}>
              {subtitle}
            </p>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* Scroll controls */}
          <motion.button
            onClick={() => scroll('left')}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'rgba(255,255,255,0.45)',
            }}
          >
            <ChevronLeft size={16} />
          </motion.button>
          <motion.button
            onClick={() => scroll('right')}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'rgba(255,255,255,0.45)',
            }}
          >
            <ChevronRight size={16} />
          </motion.button>
          <Link href={browseLink} style={{ textDecoration: 'none' }}>
            <motion.div
              whileHover={{ gap: '10px' }}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: 12, fontWeight: 600, color: accentColor,
                cursor: 'pointer', transition: 'all 0.2s',
                marginLeft: 8,
              }}
            >
              See all <ArrowRight size={12} />
            </motion.div>
          </Link>
        </div>
      </div>

      {/* Horizontal scroll */}
      <div
        ref={scrollRef}
        style={{
          display: 'flex', gap: 20,
          padding: '8px 48px 16px',
          overflowX: 'auto', overflowY: 'visible',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {stories.map((story, i) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
          >
            <StoryCard story={story} variant={cardVariant} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
