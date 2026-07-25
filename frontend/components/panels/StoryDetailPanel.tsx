'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { graphApi, GENRE_CONFIG, StoryNode } from '@/lib/api';
import { X, Star, Zap, BookOpen, Clock, Globe, TrendingUp, ExternalLink, Sparkles } from 'lucide-react';

interface Props {
  storyId: string;
  onClose: () => void;
  onExpand: () => void;
  isExpanded: boolean;
}

export default function StoryDetailPanel({ storyId, onClose, onExpand, isExpanded }: Props) {
  const { data: storyData, isLoading } = useQuery({
    queryKey: ['story-detail', storyId],
    queryFn: () => graphApi.expandNode(storyId),
  });

  const story = storyData?.nodes.find((n) => n.id === storyId);
  const relatedCount = storyData?.edges.length ?? 0;
  const genre = GENRE_CONFIG[story?.genre ?? ''] || { color: '#7c3aed', bg: 'rgba(124,58,237,0.15)', emoji: '📖' };

  return (
    <motion.div
      className="absolute right-0 top-0 bottom-0 z-50"
      initial={{ x: 420, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 420, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 32, mass: 0.9 }}
      style={{ width: 400 }}
    >
      <div
        className="h-full flex flex-col overflow-hidden"
        style={{
          background: 'rgba(6, 6, 15, 0.97)',
          borderLeft: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(40px)',
        }}
      >
        {/* Header gradient accent */}
        <div
          className="absolute top-0 right-0 w-full h-64 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 70% 50% at 70% 0%, ${genre.color}22 0%, transparent 70%)`,
          }}
        />

        {/* Close Button */}
        <div className="flex items-center justify-between p-5 relative z-10">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center text-sm"
              style={{ background: genre.bg }}
            >
              {genre.emoji}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: genre.color }}>
              {story?.genre ?? 'Loading'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}
          >
            <X size={15} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 pb-6 relative z-10" style={{ scrollbarWidth: 'thin' }}>
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div key="loading" className="flex flex-col gap-4 mt-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-6 rounded-xl animate-pulse"
                    style={{ background: 'rgba(255,255,255,0.06)', width: `${70 + i * 10}%` }}
                  />
                ))}
              </motion.div>
            ) : story ? (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                {/* Cover Art */}
                <div
                  className="w-full h-52 rounded-2xl relative overflow-hidden mb-5"
                  style={{ background: `linear-gradient(135deg, ${story.coverGradient})` }}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-15 select-none">
                    <span style={{ fontSize: '90px' }}>{genre.emoji}</span>
                  </div>
                  <div
                    className="absolute inset-0"
                    style={{ background: `radial-gradient(ellipse at 30% 40%, ${story.accentColor}60, transparent 65%)` }}
                  />
                  {/* Rating Badge */}
                  <div
                    className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold text-sm"
                    style={{ background: 'rgba(0,0,0,0.65)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.4)', backdropFilter: 'blur(10px)', fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    <Star size={13} fill="currentColor" />
                    {story.rating.toFixed(1)}
                  </div>
                  {/* Connection count */}
                  {relatedCount > 0 && (
                    <div
                      className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
                      style={{ background: `${genre.color}30`, color: genre.color, border: `1px solid ${genre.color}50`, backdropFilter: 'blur(10px)' }}
                    >
                      <Zap size={10} />
                      {relatedCount} connections
                    </div>
                  )}
                </div>

                {/* Title */}
                <h2
                  className="font-black text-2xl leading-tight mb-2"
                  style={{ fontFamily: 'Outfit, sans-serif', color: 'rgba(255,255,255,0.96)' }}
                >
                  {story.title}
                </h2>

                {/* Tags Row */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {story.mood?.map((m) => (
                    <span
                      key={m}
                      className="text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize"
                      style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.65)' }}
                    >
                      {m}
                    </span>
                  ))}
                </div>

                {/* Synopsis */}
                <div className="mb-5">
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.75 }}>
                    {story.synopsis}
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { icon: <BookOpen size={13} />, label: 'Episodes', value: story.episodeCount },
                    { icon: <Clock size={13} />, label: 'Duration', value: story.totalDuration },
                    { icon: <Globe size={13} />, label: 'Language', value: story.language },
                    { icon: <TrendingUp size={13} />, label: 'Reviews', value: story.ratingCount?.toLocaleString() },
                  ].map(({ icon, label, value }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                    >
                      <span style={{ color: genre.color }}>{icon}</span>
                      <div>
                        <div className="text-[9px] text-white/40 font-semibold uppercase tracking-wider">{label}</div>
                        <div className="text-xs font-bold text-white/85">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pacing & Tone */}
                <div className="flex gap-2 mb-6">
                  <div
                    className="flex-1 text-center py-2.5 rounded-xl text-xs font-semibold capitalize"
                    style={{ background: `${genre.color}18`, color: genre.color, border: `1px solid ${genre.color}30` }}
                  >
                    <div className="text-[9px] text-white/40 mb-0.5 font-bold uppercase tracking-wider">Tone</div>
                    {story.tone}
                  </div>
                  <div
                    className="flex-1 text-center py-2.5 rounded-xl text-xs font-semibold capitalize"
                    style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.09)' }}
                  >
                    <div className="text-[9px] text-white/40 mb-0.5 font-bold uppercase tracking-wider">Pacing</div>
                    {story.pacing}
                  </div>
                </div>

                {/* Related Stories */}
                {storyData && storyData.nodes.length > 1 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles size={12} style={{ color: genre.color }} />
                      <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        Similar Stories
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      {storyData.nodes
                        .filter((n) => n.id !== storyId)
                        .slice(0, 4)
                        .map((related) => {
                          const rGenre = GENRE_CONFIG[related.genre] || { color: '#7c3aed', bg: 'rgba(124,58,237,0.15)', emoji: '📖' };
                          return (
                            <div
                              key={related.id}
                              className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group"
                              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                              onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)';
                                (e.currentTarget as HTMLElement).style.borderColor = `${rGenre.color}40`;
                              }}
                              onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                              }}
                            >
                              <div
                                className="w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0"
                                style={{ background: rGenre.bg }}
                              >
                                {rGenre.emoji}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-semibold text-white/85 truncate">{related.title}</div>
                                <div className="text-[10px]" style={{ color: rGenre.color }}>{related.genre}</div>
                              </div>
                              <div className="flex items-center gap-1 text-[10px] text-amber-400 font-mono">
                                <Star size={8} fill="currentColor" />
                                {related.rating?.toFixed(1)}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div key="no-data" className="text-center mt-16 text-white/30 text-sm">
                No data available
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
