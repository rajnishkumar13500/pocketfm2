'use client';

import { memo, useRef } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { GENRE_CONFIG } from '@/lib/api';

interface StoryNodeData {
  id: string;
  title: string;
  synopsis: string;
  genre: string;
  tone: string;
  pacing: string;
  episodeCount: number;
  rating: number;
  ratingCount: number;
  coverGradient: string;
  accentColor: string;
  mood: string[];
  imageUrl?: string;
  isFocused?: boolean;
  isOrbiting?: boolean;
  isDimmed?: boolean;
  isOverview?: boolean;
  isDeepView?: boolean;
  onSelect?: (id: string) => void;
  onDoubleClick?: (id: string) => void;
  onOpenStory?: (id: string) => void;
}

const SPRING = { type: 'spring' as const, stiffness: 130, damping: 22, mass: 0.85 };

function StoryNodeComponent({ data }: NodeProps & { data: StoryNodeData }) {
  const genre = GENRE_CONFIG[data.genre] || { color: '#7c3aed', bg: 'rgba(124,58,237,0.15)', emoji: '📖' };
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clickCountRef = useRef(0);

  const variant = data.isFocused ? 'focused'
    : data.isDimmed   ? 'dimmed'
    : data.isOrbiting ? 'orbiting'
    : 'overview';

  const variants = {
    hidden:   { opacity: 0, scale: 0.4, y: 20 },
    overview: { opacity: 0.88, scale: 1,    y: 0, transition: SPRING },
    orbiting: { opacity: 1,    scale: 1,    y: 0, transition: SPRING },
    focused:  { opacity: 1,    scale: 1.08, y: 0, transition: SPRING },
    dimmed:   { opacity: 0.09, scale: 0.9,  y: 0, transition: { duration: 0.65 } },
    exit:     { opacity: 0,    scale: 0.4,  y: 20, transition: { duration: 0.45 } },
  };

  const isClickable = !data.isDimmed;

  // Distinguish single vs double click
  const handleClick = () => {
    if (!isClickable) return;

    // In deep view: clicking any card opens its story detail immediately
    if (data.isDeepView || data.isFocused || data.isOrbiting) {
      // Single-tap opens story directly via onOpenStory
      data.onOpenStory?.(data.id);
      return;
    }

    clickCountRef.current += 1;
    if (clickCountRef.current === 1) {
      clickTimerRef.current = setTimeout(() => {
        if (clickCountRef.current === 1) data.onSelect?.(data.id);
        clickCountRef.current = 0;
      }, 240);
    } else {
      if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
      clickCountRef.current = 0;
      data.onDoubleClick?.(data.id);
    }
  };

  const showSynopsis = data.isDeepView && data.isFocused;

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate={variant}
      exit="exit"
      onClick={handleClick}
      style={{
        width: showSynopsis ? 220 : 192,
        borderRadius: 22,
        background: 'rgba(10,10,22,0.93)',
        border: `1.5px solid ${
          data.isFocused  ? genre.color :
          data.isOrbiting ? genre.color + '50' :
          'rgba(255,255,255,0.09)'
        }`,
        backdropFilter: 'blur(24px)',
        cursor: isClickable ? 'pointer' : 'default',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: data.isFocused
          ? `0 0 0 2px ${genre.color}, 0 0 55px ${genre.color}45, 0 28px 56px rgba(0,0,0,0.8)`
          : data.isOrbiting
          ? `0 0 0 1px ${genre.color}35, 0 12px 32px rgba(0,0,0,0.55)`
          : '0 6px 24px rgba(0,0,0,0.45)',
        pointerEvents: isClickable ? 'all' : 'none',
        transition: 'width 0.4s ease, box-shadow 0.55s ease, border-color 0.55s ease',
      }}
      whileHover={isClickable ? {
        y: -5,
        scale: data.isFocused ? 1.1 : 1.04,
        boxShadow: `0 0 0 1.5px ${genre.color}, 0 0 28px ${genre.color}55, 0 24px 48px rgba(0,0,0,0.7)`,
        transition: { type: 'spring', stiffness: 280, damping: 26 },
      } : {}}
    >
      {/* Focused pulsing halos */}
      {data.isFocused && (
        <>
          <motion.div style={{ position: 'absolute', inset: -12, borderRadius: 32, border: `2px solid ${genre.color}80`, zIndex: -1, pointerEvents: 'none' }}
            animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.04, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div style={{ position: 'absolute', inset: -26, borderRadius: 44, border: `1px solid ${genre.color}30`, zIndex: -2, pointerEvents: 'none' }}
            animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.06, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
          />
        </>
      )}

      {/* Cover gradient */}
      <div style={{
        height: 98,
        background: `linear-gradient(140deg, ${data.coverGradient})`,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Emoji */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 58, opacity: 0.18, userSelect: 'none' }}>
          {genre.emoji}
        </div>
        {/* Accent radial */}
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 28% 38%, ${data.accentColor}60, transparent 65%)` }} />
        {/* Bottom fade */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '55%', background: 'linear-gradient(to bottom, transparent, rgba(10,10,22,0.97))', pointerEvents: 'none' }} />

        {/* Genre pill */}
        <div style={{ position: 'absolute', top: 7, left: 7, display: 'flex', alignItems: 'center', gap: 4, padding: '2px 7px 2px 5px', borderRadius: 20, fontSize: 8, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: genre.color, background: genre.bg, border: `1px solid ${genre.color}40` }}>
          <span>{genre.emoji}</span><span>{data.genre}</span>
        </div>

        {/* Rating */}
        <div style={{ position: 'absolute', top: 7, right: 7, display: 'flex', alignItems: 'center', gap: 3, padding: '2px 6px', borderRadius: 20, fontSize: 9, fontWeight: 800, background: 'rgba(0,0,0,0.62)', border: '1px solid rgba(245,158,11,0.35)', color: '#f59e0b', fontFamily: 'JetBrains Mono, monospace' }}>
          <Star size={8} fill="currentColor" />{data.rating?.toFixed(1)}
        </div>

        {/* Double-click hint badge (when focused) */}
        {data.isFocused && !showSynopsis && (
          <div style={{ position: 'absolute', bottom: 6, right: 7, fontSize: 8, color: `${genre.color}cc`, fontWeight: 700, letterSpacing: '0.05em' }}>
            double-tap to read →
          </div>
        )}
      </div>

      {/* Card body */}
      <div style={{ padding: '9px 13px 12px' }}>
        {/* Title */}
        <div style={{
          fontFamily: 'Outfit, sans-serif', fontSize: 13, fontWeight: 800, lineHeight: 1.3,
          color: 'rgba(255,255,255,0.95)', marginBottom: showSynopsis ? 7 : 8,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {data.title}
        </div>

        {/* Synopsis — only in deep view */}
        {showSynopsis && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            style={{ fontSize: 10, lineHeight: 1.65, color: 'rgba(255,255,255,0.58)', marginBottom: 8, overflow: 'hidden' }}
          >
            {(data.synopsis || '').slice(0, 110)}{data.synopsis?.length > 110 ? '…' : ''}
          </motion.div>
        )}

        {/* Footer bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 7, borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <span style={{ fontSize: 9, padding: '2px 8px', borderRadius: 8, background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)', fontWeight: 600, textTransform: 'capitalize' }}>
            {data.tone}
          </span>
          <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)', fontFamily: 'JetBrains Mono, monospace' }}>
            {data.episodeCount} ep
          </span>
        </div>
      </div>

      {/* Handles (invisible) */}
      {[Position.Top, Position.Bottom, Position.Left, Position.Right].map((pos) => (
        <Handle key={pos} type={pos === Position.Top || pos === Position.Left ? 'target' : 'source'}
          position={pos} style={{ opacity: 0, width: 4, height: 4 }} />
      ))}
    </motion.div>
  );
}

export const StoryNodeMemo = memo(StoryNodeComponent);
export default StoryNodeMemo;
