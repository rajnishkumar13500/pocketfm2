'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Play, Map, Star, Clock } from 'lucide-react';
import { StoryNode, GENRE_CONFIG } from '@/lib/api';
import { useStore } from '@/lib/store';

interface HeroSectionProps {
  featured: StoryNode | null;
}

export default function HeroSection({ featured }: HeroSectionProps) {
  const { playStory } = useStore();

  const story = featured || {
    id: 'hero-default',
    title: 'StoryVerse AI',
    synopsis: 'Explore thousands of connected stories through an AI-powered knowledge graph. Every recommendation explained. Every connection meaningful.',
    genre: 'Fantasy',
    tone: 'Epic',
    pacing: 'Fast',
    episodeCount: 0,
    totalDuration: '',
    rating: 5.0,
    ratingCount: 0,
    coverGradient: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)',
    accentColor: '#a855f7',
    mood: [],
    audienceAge: 'All',
    year: 2024,
    language: 'English',
  };

  const cfg = GENRE_CONFIG[story.genre] || { color: '#a855f7', bg: 'rgba(168,85,247,0.15)', emoji: '📖' };

  return (
    <section style={{
      position: 'relative',
      minHeight: '88vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      padding: '60px 48px',
    }}>

      {/* Background glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 60% 70% at 65% 50%, ${cfg.color}16 0%, transparent 60%),
          radial-gradient(ellipse 35% 40% at 10% 80%, rgba(6,182,212,0.08) 0%, transparent 50%),
          radial-gradient(ellipse 40% 50% at 85% 10%, rgba(168,85,247,0.06) 0%, transparent 50%)
        `,
      }} />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            x: [0, (i % 2 === 0 ? 1 : -1) * (20 + i * 8), 0],
            y: [0, (i % 3 === 0 ? -1 : 1) * (18 + i * 6), 0],
            opacity: [0.2, 0.55, 0.2],
          }}
          transition={{ duration: 4 + i * 1.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
          style={{
            position: 'absolute',
            width: 4, height: 4, borderRadius: '50%',
            background: i % 2 === 0 ? cfg.color : '#22d3ee',
            left: `${8 + i * 14}%`,
            top: `${15 + (i % 3) * 22}%`,
            boxShadow: `0 0 12px ${i % 2 === 0 ? cfg.color : '#22d3ee'}`,
          }}
        />
      ))}

      {/* ── Two-column layout ─────────────────────────────────────── */}
      <div style={{
        position: 'relative', zIndex: 2,
        width: '100%', maxWidth: 1200, margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        gap: 64,
      }}>

        {/* LEFT — Text content */}
        <div style={{ flex: '1 1 0', minWidth: 0 }}>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 14px', borderRadius: 20,
              background: `${cfg.color}18`,
              border: `1px solid ${cfg.color}40`,
              fontSize: 11, fontWeight: 700, color: cfg.color,
              marginBottom: 24, letterSpacing: '0.05em',
            }}
          >
            <span>✨</span>
            <span>FEATURED STORY</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: 'clamp(32px, 4vw, 58px)',
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-1px',
              marginBottom: 20,
              background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.65) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {story.title}
          </motion.h1>

          {/* Synopsis */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              fontSize: 16, lineHeight: 1.75,
              color: 'rgba(255,255,255,0.55)',
              marginBottom: 28,
            }}
          >
            {story.synopsis.slice(0, 200)}{story.synopsis.length > 200 ? '…' : ''}
          </motion.p>

          {/* Meta row */}
          {story.rating > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 32, flexWrap: 'wrap' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#f59e0b', fontSize: 14, fontWeight: 700 }}>
                <Star size={14} fill="currentColor" />
                {story.rating.toFixed(1)}
                <span style={{ color: 'rgba(255,255,255,0.35)', fontWeight: 400, fontSize: 12 }}>
                  ({(story.ratingCount / 1000).toFixed(0)}k ratings)
                </span>
              </div>
              {story.episodeCount > 0 && (
                <>
                  <div style={{ width: 1, height: 16, background: 'rgba(255,255,255,0.12)' }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>
                    <Clock size={13} />
                    {story.totalDuration}
                  </div>
                  <div style={{ width: 1, height: 16, background: 'rgba(255,255,255,0.12)' }} />
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>
                    {story.episodeCount} episodes
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}
          >
            {story.episodeCount > 0 ? (
              <motion.button
                onClick={() => playStory(story)}
                whileHover={{ scale: 1.05, boxShadow: `0 0 30px ${cfg.color}50` }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '14px 28px', borderRadius: 16,
                  background: `linear-gradient(135deg, ${cfg.color}, #7c3aed)`,
                  border: 'none', cursor: 'pointer',
                  fontFamily: 'Outfit, sans-serif', fontSize: 15, fontWeight: 700,
                  color: '#fff', boxShadow: `0 8px 32px ${cfg.color}40`,
                }}
              >
                <Play size={18} fill="white" />
                Listen Now
              </motion.button>
            ) : (
              <Link href="/browse" style={{ textDecoration: 'none' }}>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: `0 0 30px ${cfg.color}50` }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '14px 28px', borderRadius: 16,
                    background: `linear-gradient(135deg, ${cfg.color}, #7c3aed)`,
                    border: 'none', cursor: 'pointer',
                    fontFamily: 'Outfit, sans-serif', fontSize: 15, fontWeight: 700,
                    color: '#fff', boxShadow: `0 8px 32px ${cfg.color}40`,
                  }}
                >
                  <Play size={18} fill="white" />
                  Explore Stories
                </motion.button>
              </Link>
            )}

            <Link href="/discover" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.05, borderColor: cfg.color }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '14px 28px', borderRadius: 16,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  cursor: 'pointer',
                  fontFamily: 'Outfit, sans-serif', fontSize: 15, fontWeight: 700,
                  color: 'rgba(255,255,255,0.8)',
                  backdropFilter: 'blur(16px)',
                }}
              >
                <Map size={18} />
                Open Story Map
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* RIGHT — Cover art (only when a real story is featured) */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 110, damping: 20 }}
            style={{ flexShrink: 0 }}
          >
            {/* Glow halo behind the card */}
            <div style={{
              position: 'relative',
              width: 280, height: 380,
            }}>
              {/* Ambient glow */}
              <div style={{
                position: 'absolute', inset: -24, borderRadius: 40,
                background: `radial-gradient(ellipse at 50% 50%, ${cfg.color}30 0%, transparent 70%)`,
                filter: 'blur(24px)',
                pointerEvents: 'none',
              }} />

              {/* Card */}
              <div style={{
                width: '100%', height: '100%',
                borderRadius: 24,
                background: story.coverGradient,
                overflow: 'hidden',
                boxShadow: `0 32px 80px ${cfg.color}35, 0 0 0 1px ${cfg.color}25`,
                position: 'relative',
              }}>
                {story.imageUrl ? (
                  <img
                    src={story.imageUrl}
                    alt={story.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                ) : (
                  <div style={{
                    width: '100%', height: '100%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 90,
                  }}>
                    {cfg.emoji}
                  </div>
                )}

                {/* Bottom info overlay */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  padding: '32px 20px 20px',
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.75))',
                }}>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: 5,
                    padding: '3px 10px', borderRadius: 10,
                    background: `${cfg.color}cc`,
                    fontSize: 10, fontWeight: 700, color: '#fff',
                    letterSpacing: 1, marginBottom: 6,
                  }}>
                    {cfg.emoji} {story.genre.toUpperCase()}
                  </div>
                  <div style={{
                    color: '#fff', fontFamily: 'Outfit, sans-serif',
                    fontWeight: 700, fontSize: 15, lineHeight: 1.3,
                  }}>
                    {story.title}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom fade into content */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 120,
        background: 'linear-gradient(transparent, #03030a)',
        pointerEvents: 'none',
      }} />
    </section>
  );
}
