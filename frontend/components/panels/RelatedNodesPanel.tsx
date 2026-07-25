'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { StoryNode, GraphEdge, GENRE_CONFIG, EDGE_LABELS } from '@/lib/api';

interface Props {
  focusedId: string | null;
  allStories: StoryNode[];
  allEdges: GraphEdge[];
  onSelect: (id: string) => void;
  deepViewIndex?: number;
  deepViewList?: string[];
}

const MAX_RELATED = 5;
// MiniMap: bottom=24, height=132 → panel sits flush above it
const MINIMAP_BOTTOM = 24;
const MINIMAP_HEIGHT = 132;
const PANEL_BOTTOM   = MINIMAP_BOTTOM + MINIMAP_HEIGHT; // = 156

export default function RelatedNodesPanel({
  focusedId, allStories, allEdges, onSelect, deepViewIndex = -1, deepViewList = [],
}: Props) {
  if (!focusedId) return null;

  // Top 5 related stories sorted by edge score
  const relatedMap = new Map<string, { edgeType: string; score: number }>();
  allEdges.forEach((e) => {
    const otherId = e.source === focusedId ? e.target : e.target === focusedId ? e.source : null;
    if (!otherId || relatedMap.has(otherId)) return;
    relatedMap.set(otherId, { edgeType: e.type, score: e.score ?? 0 });
  });

  const related = [...relatedMap.entries()]
    .map(([id, meta]) => ({ story: allStories.find((s) => s.id === id)!, ...meta }))
    .filter((r) => r.story)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RELATED);

  if (related.length === 0) return null;

  const focusedGenre = GENRE_CONFIG[allStories.find((s) => s.id === focusedId)?.genre ?? ''] || { color: '#7c3aed', emoji: '📖' };

  return (
    <AnimatePresence>
      <motion.div
        key={focusedId}
        initial={{ opacity: 0, y: 12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 280, damping: 30, mass: 0.8 }}
        style={{
          position:     'absolute',
          bottom:       PANEL_BOTTOM,   // flush above minimap
          right:        24,
          width:        220,
          maxHeight:    260,
          display:      'flex',
          flexDirection:'column',
          overflow:     'hidden',
          // Matching background/border with minimap but rounded only on top
          background:   'rgba(6, 6, 15, 0.94)',
          border:       '1px solid rgba(255, 255, 255, 0.09)',
          borderBottom: 'none',                      // flush join with minimap
          borderRadius: '16px 16px 0 0',
          backdropFilter: 'blur(24px)',
          boxShadow:    '0 -4px 24px rgba(0,0,0,0.5)',
          zIndex:       200,
        }}
      >
        {/* Header */}
        <div style={{
          padding: '9px 13px 7px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', gap: 7,
          flexShrink: 0,
        }}>
          <Users size={11} style={{ color: focusedGenre.color }} />
          <span style={{
            fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)',
          }}>
            Related · {related.length}
          </span>
          <div style={{ flex: 1 }} />
          <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.25)' }}>scroll ↕</span>
        </div>

        {/* Scrollable list */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '5px 7px 6px', scrollbarWidth: 'thin' }}>
          {related.map(({ story, edgeType, score }, i) => {
            const cfg = GENRE_CONFIG[story.genre] || { color: '#7c3aed', bg: 'rgba(124,58,237,0.15)', emoji: '📖' };
            const label = EDGE_LABELS[edgeType] || edgeType;
            const isActive = deepViewList[deepViewIndex] === story.id;

            return (
              <motion.button
                key={story.id}
                onClick={() => onSelect(story.id)}
                style={{
                  width: '100%',
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '7px 7px',
                  borderRadius: 11,
                  background: isActive ? `${cfg.color}18` : 'transparent',
                  border: isActive ? `1px solid ${cfg.color}35` : '1px solid transparent',
                  cursor: 'pointer', textAlign: 'left', marginBottom: 2,
                  transition: 'background 0.2s, border 0.2s',
                }}
                whileHover={{ background: `${cfg.color}14`, x: 1.5, transition: { duration: 0.12 } }}
                whileTap={{ scale: 0.97 }}
              >
                {/* Index */}
                <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.22)', fontFamily: 'JetBrains Mono, monospace', width: 12, flexShrink: 0, textAlign: 'right' }}>
                  {i + 1}
                </span>

                {/* Emoji */}
                <div style={{ width: 28, height: 28, borderRadius: 9, background: cfg.bg, border: `1px solid ${cfg.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, flexShrink: 0 }}>
                  {cfg.emoji}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.88)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: 'Outfit, sans-serif', marginBottom: 2 }}>
                    {story.title}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span style={{ fontSize: 7.5, fontWeight: 700, color: cfg.color, background: `${cfg.color}18`, padding: '1px 5px', borderRadius: 5, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
                      {label}
                    </span>
                    <span style={{ fontSize: 8.5, color: '#f59e0b', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>
                      ★{story.rating?.toFixed(1)}
                    </span>
                  </div>
                </div>

                <ArrowRight size={10} style={{ color: isActive ? cfg.color : 'rgba(255,255,255,0.2)', flexShrink: 0 }} />
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
