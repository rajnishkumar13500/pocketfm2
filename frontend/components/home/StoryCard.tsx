'use client';

import { motion } from 'framer-motion';
import { Star, Clock, Play, BookmarkPlus, BookmarkCheck } from 'lucide-react';
import Link from 'next/link';
import { StoryNode, GENRE_CONFIG } from '@/lib/api';
import { useStore } from '@/lib/store';

interface StoryCardProps {
  story: StoryNode;
  variant?: 'default' | 'large' | 'compact' | 'horizontal';
  showRank?: number;
}

export default function StoryCard({ story, variant = 'default', showRank }: StoryCardProps) {
  const { playStory, toggleBookmark, isBookmarked } = useStore();
  const cfg = GENRE_CONFIG[story.genre] || { color: '#a855f7', bg: 'rgba(168,85,247,0.15)', emoji: '📖' };
  const bookmarked = isBookmarked(story.id);

  if (variant === 'horizontal') {
    return (
      <motion.div
        whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.04)' }}
        style={{
          display: 'flex', alignItems: 'center', gap: 14,
          padding: '10px 16px', borderRadius: 14,
          border: '1px solid rgba(255,255,255,0.04)',
          cursor: 'pointer', transition: 'all 0.2s',
        }}
      >
        {showRank !== undefined && (
          <div style={{
            width: 28, textAlign: 'center', fontFamily: 'Outfit, sans-serif',
            fontSize: 20, fontWeight: 900, color: showRank <= 3 ? cfg.color : 'rgba(255,255,255,0.2)',
            flexShrink: 0,
          }}>
            {showRank}
          </div>
        )}
        <Link href={`/story/${story.id}`} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 14, flex: 1 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 12, flexShrink: 0,
            background: story.coverGradient,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 24, boxShadow: `0 4px 16px ${cfg.color}25`,
            overflow: 'hidden'
          }}>
            {story.imageUrl ? (
              <img src={story.imageUrl} alt={story.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              cfg.emoji
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.9)',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              marginBottom: 3,
            }}>
              {story.title}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11 }}>
              <span style={{ color: cfg.color, fontWeight: 600 }}>{story.genre}</span>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <span style={{ color: '#f59e0b', display: 'flex', alignItems: 'center', gap: 3 }}>
                <Star size={9} fill="currentColor" />{story.rating.toFixed(1)}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <span style={{ color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: 3 }}>
                <Clock size={9} />{story.totalDuration}
              </span>
            </div>
          </div>
        </Link>
        <motion.button
          onClick={() => playStory(story)}
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
          style={{
            width: 32, height: 32, borderRadius: 8,
            background: `${cfg.color}20`, border: `1px solid ${cfg.color}40`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: cfg.color, flexShrink: 0,
          }}
        >
          <Play size={12} fill="currentColor" />
        </motion.button>
      </motion.div>
    );
  }

  const isLarge = variant === 'large';
  const cardW = isLarge ? 200 : 160;
  const cardH = isLarge ? 220 : 180;

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      style={{
        width: cardW, flexShrink: 0, cursor: 'pointer', position: 'relative',
      }}
    >
      <Link href={`/story/${story.id}`} style={{ textDecoration: 'none' }}>
        {/* Cover */}
        <div style={{
          width: cardW, height: cardH, borderRadius: 18,
          background: story.coverGradient,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: isLarge ? 52 : 40,
          position: 'relative', overflow: 'hidden',
          boxShadow: `0 8px 32px ${cfg.color}30, 0 2px 8px rgba(0,0,0,0.5)`,
          border: `1px solid ${cfg.color}25`,
        }}>
          {story.imageUrl ? (
            <img src={story.imageUrl} alt={story.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            cfg.emoji
          )}
          {/* Gradient overlay */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%',
            background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
          }} />
          {/* Genre badge */}
          <div style={{
            position: 'absolute', top: 10, left: 10,
            padding: '3px 8px', borderRadius: 6,
            background: `${cfg.color}25`, border: `1px solid ${cfg.color}40`,
            fontSize: 9, fontWeight: 700, color: cfg.color,
            backdropFilter: 'blur(8px)',
          }}>
            {story.genre.toUpperCase()}
          </div>
          {/* Rating */}
          <div style={{
            position: 'absolute', bottom: 10, right: 10,
            display: 'flex', alignItems: 'center', gap: 3,
            fontSize: 11, fontWeight: 700, color: '#f59e0b',
          }}>
            <Star size={10} fill="currentColor" />
            {story.rating.toFixed(1)}
          </div>
        </div>

        {/* Info */}
        <div style={{ marginTop: 10, paddingLeft: 2 }}>
          <div style={{
            fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.92)',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            marginBottom: 4,
          }}>
            {story.title}
          </div>
          <div style={{
            fontSize: 11, color: 'rgba(255,255,255,0.4)',
            display: 'flex', alignItems: 'center', gap: 5,
          }}>
            <Clock size={9} />
            {story.totalDuration}
            <span style={{ color: 'rgba(255,255,255,0.15)' }}>·</span>
            {story.episodeCount} eps
          </div>
        </div>
      </Link>

      {/* Bookmark button */}
      <motion.button
        onClick={(e) => { e.preventDefault(); toggleBookmark(story.id); }}
        whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.85 }}
        style={{
          position: 'absolute', top: 10, right: 10,
          width: 28, height: 28, borderRadius: 7,
          background: bookmarked ? `${cfg.color}30` : 'rgba(0,0,0,0.5)',
          border: bookmarked ? `1px solid ${cfg.color}60` : '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: bookmarked ? cfg.color : 'rgba(255,255,255,0.6)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {bookmarked ? <BookmarkCheck size={12} fill="currentColor" /> : <BookmarkPlus size={12} />}
      </motion.button>

      {/* Quick play */}
      <motion.button
        onClick={(e) => { e.preventDefault(); playStory(story); }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{
          position: 'absolute', bottom: 46, left: '50%', transform: 'translateX(-50%)',
          width: 40, height: 40, borderRadius: 12,
          background: 'rgba(0,0,0,0.75)',
          border: `1px solid ${cfg.color}60`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: '#fff',
          backdropFilter: 'blur(16px)',
          boxShadow: `0 4px 20px rgba(0,0,0,0.6)`,
        }}
      >
        <Play size={16} fill="white" />
      </motion.button>
    </motion.div>
  );
}
