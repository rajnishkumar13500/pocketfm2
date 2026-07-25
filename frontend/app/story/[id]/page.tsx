'use client';

import { use } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Star, Clock, Play, BookmarkPlus, BookmarkCheck, Share2, ArrowLeft, Map, Lock, Headphones } from 'lucide-react';
import Link from 'next/link';
import { graphApi, GENRE_CONFIG, MOCK_STORIES } from '@/lib/api';
import { useStore } from '@/lib/store';
import PageShell from '@/components/layout/PageShell';
import StoryCard from '@/components/home/StoryCard';
import GenreRow from '@/components/home/GenreRow';

export default function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { playStory, toggleBookmark, isBookmarked } = useStore();

  const { data: story, isLoading } = useQuery({
    queryKey: ['story', id],
    queryFn: () => graphApi.getStoryDetails(id),
    staleTime: 120_000,
  });

  const { data: episodes } = useQuery({
    queryKey: ['episodes', id],
    queryFn: () => graphApi.getEpisodes(id),
    enabled: !!story,
    staleTime: 120_000,
  });

  const { data: similar } = useQuery({
    queryKey: ['similar', id],
    queryFn: () => graphApi.getSimilarStories(id),
    enabled: !!story,
    staleTime: 120_000,
  });

  // Fallback to mock data if needed
  const storyData = story || MOCK_STORIES.find((s) => s.id === id) || MOCK_STORIES[0];
  const cfg = GENRE_CONFIG[storyData.genre] || { color: '#a855f7', bg: 'rgba(168,85,247,0.15)', emoji: '📖' };
  const bookmarked = isBookmarked(storyData.id);
  const similarStories = similar?.length ? similar : MOCK_STORIES.filter((s) => s.genre === storyData.genre && s.id !== storyData.id).slice(0, 6);

  if (isLoading && !storyData) {
    return (
      <PageShell>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>🌌</div>
            <p style={{ color: 'rgba(255,255,255,0.4)' }}>Loading story…</p>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      {/* Back button */}
      <div style={{ padding: '24px 48px 0' }}>
        <Link href="/browse" style={{ textDecoration: 'none' }}>
          <motion.div
            whileHover={{ x: -4 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.45)',
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={14} /> Back to Browse
          </motion.div>
        </Link>
      </div>

      {/* Hero section */}
      <div style={{ position: 'relative', padding: '32px 48px 48px', overflow: 'hidden' }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(ellipse 60% 70% at 20% 50%, ${cfg.color}14 0%, transparent 60%)`,
        }} />

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 48, alignItems: 'start', position: 'relative' }}>
          {/* Cover */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{
              width: 260, height: 320, borderRadius: 24,
              background: storyData.coverGradient,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 80, position: 'relative', overflow: 'hidden',
              boxShadow: `0 24px 80px ${cfg.color}40, 0 0 0 1px ${cfg.color}20`,
            }}>
              {storyData.imageUrl ? (
                <img src={storyData.imageUrl} alt={storyData.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                cfg.emoji
              )}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.5) 100%)',
              }} />
              <div style={{
                position: 'absolute', bottom: 14, left: 14, right: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: cfg.color, background: `${cfg.color}20`, padding: '3px 8px', borderRadius: 6, border: `1px solid ${cfg.color}40` }}>
                  {storyData.genre.toUpperCase()}
                </span>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#f59e0b', display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Star size={10} fill="currentColor" />
                  {storyData.rating.toFixed(1)}
                </span>
              </div>
            </div>

            {/* Action buttons under cover */}
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              <motion.button
                onClick={() => playStory(storyData)}
                whileHover={{ scale: 1.03, boxShadow: `0 8px 32px ${cfg.color}50` }}
                whileTap={{ scale: 0.97 }}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  padding: '12px', borderRadius: 14,
                  background: `linear-gradient(135deg, ${cfg.color}, #7c3aed)`,
                  border: 'none', cursor: 'pointer',
                  fontSize: 13, fontWeight: 700, color: '#fff',
                  boxShadow: `0 6px 24px ${cfg.color}40`,
                }}
              >
                <Play size={14} fill="white" /> Play
              </motion.button>
              <motion.button
                onClick={() => toggleBookmark(storyData.id)}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: bookmarked ? `${cfg.color}20` : 'rgba(255,255,255,0.05)',
                  border: bookmarked ? `1px solid ${cfg.color}50` : '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: bookmarked ? cfg.color : 'rgba(255,255,255,0.5)',
                }}
              >
                {bookmarked ? <BookmarkCheck size={16} fill="currentColor" /> : <BookmarkPlus size={16} />}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'rgba(255,255,255,0.5)',
                }}
              >
                <Share2 size={16} />
              </motion.button>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h1 style={{
              fontFamily: 'Outfit, sans-serif', fontSize: 42, fontWeight: 900,
              color: '#fff', letterSpacing: '-0.8px', marginBottom: 12, lineHeight: 1.1,
            }}>
              {storyData.title}
            </h1>

            {/* Meta row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#f59e0b', fontSize: 14, fontWeight: 700 }}>
                <Star size={14} fill="currentColor" />
                {storyData.rating.toFixed(1)}
                <span style={{ color: 'rgba(255,255,255,0.3)', fontWeight: 400, fontSize: 12 }}>
                  ({(storyData.ratingCount / 1000).toFixed(0)}k)
                </span>
              </div>
              <div style={{ width: 1, height: 16, background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>
                <Headphones size={13} /> {storyData.episodeCount} episodes
              </div>
              <div style={{ width: 1, height: 16, background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>
                <Clock size={13} /> {storyData.totalDuration}
              </div>
              <div style={{ width: 1, height: 16, background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>{storyData.year}</div>
              <div style={{ width: 1, height: 16, background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>{storyData.language}</div>
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
              {[storyData.genre, storyData.tone, storyData.pacing + ' Paced', storyData.audienceAge].map((tag) => (
                <span key={tag} style={{
                  padding: '4px 12px', borderRadius: 8,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.55)',
                }}>
                  {tag}
                </span>
              ))}
            </div>

            {/* Synopsis */}
            <p style={{
              fontSize: 15, lineHeight: 1.75,
              color: 'rgba(255,255,255,0.62)',
              marginBottom: 28, maxWidth: 560,
            }}>
              {storyData.synopsis}
            </p>

            {/* Themes */}
            {(story as any)?.themes?.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em', marginBottom: 10 }}>THEMES</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {(story as any).themes.map((theme: string) => (
                    <span key={theme} style={{
                      padding: '4px 12px', borderRadius: 8,
                      background: `${cfg.color}15`, border: `1px solid ${cfg.color}30`,
                      fontSize: 11, fontWeight: 600, color: cfg.color,
                    }}>
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Discover in Graph */}
            <Link href={`/discover?focus=${storyData.id}`} style={{ textDecoration: 'none' }}>
              <motion.div
                whileHover={{ borderColor: `${cfg.color}60`, background: `${cfg.color}08` }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '10px 18px', borderRadius: 14,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.5)',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
              >
                <Map size={13} />
                View in Story Map
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Episodes */}
      {episodes && episodes.length > 0 && (
        <div style={{ padding: '0 48px 48px' }}>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontSize: 22, fontWeight: 800,
            color: 'rgba(255,255,255,0.9)', marginBottom: 20,
          }}>
            Episodes
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {episodes.map((ep, i) => (
              <motion.div
                key={ep.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ background: 'rgba(255,255,255,0.04)' }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '14px 16px', borderRadius: 14,
                  border: '1px solid transparent',
                  cursor: ep.isLocked ? 'default' : 'pointer',
                  transition: 'all 0.2s',
                }}
                onClick={() => !ep.isLocked && playStory(storyData, i)}
              >
                <div style={{
                  width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                  background: ep.isLocked ? 'rgba(255,255,255,0.05)' : `${cfg.color}20`,
                  border: `1px solid ${ep.isLocked ? 'rgba(255,255,255,0.07)' : cfg.color + '40'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: ep.isLocked ? 'rgba(255,255,255,0.25)' : cfg.color,
                }}>
                  {ep.isLocked ? <Lock size={14} /> : <Play size={14} fill="currentColor" />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: 13, fontWeight: 600,
                    color: ep.isLocked ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.85)',
                    marginBottom: 2,
                  }}>
                    Ep {ep.number}: {ep.title}
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
                    {ep.duration}
                  </div>
                </div>
                {ep.isLocked && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 6,
                    background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.3)',
                  }}>
                    PREMIUM
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Similar stories */}
      {similarStories.length > 0 && (
        <GenreRow
          title="You Might Also Like"
          subtitle="AI-matched stories from the knowledge graph"
          stories={similarStories}
          accentColor={cfg.color}
          emoji="🔗"
        />
      )}

      <div style={{ height: 40 }} />
    </PageShell>
  );
}
