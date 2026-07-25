'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { BookmarkCheck, Clock, Play, Star, BookOpen, History, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { MOCK_STORIES, GENRE_CONFIG } from '@/lib/api';
import PageShell from '@/components/layout/PageShell';
import StoryCard from '@/components/home/StoryCard';

const TABS = [
  { id: 'bookmarks', label: 'Bookmarks', icon: BookmarkCheck },
  { id: 'history', label: 'History', icon: History },
  { id: 'inprogress', label: 'In Progress', icon: PlayCircle },
];

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState('bookmarks');
  const { bookmarks, history } = useStore();

  // Use mock stories that match bookmarked/history IDs, or show samples
  const bookmarkedStories = MOCK_STORIES.filter((s) => bookmarks.has(s.id));
  const historyStories = MOCK_STORIES.filter((s) => history.includes(s.id));
  // "In progress" = first 3 stories for demo
  const inProgressStories = MOCK_STORIES.slice(0, 3);

  const getContent = () => {
    if (activeTab === 'bookmarks') return bookmarkedStories;
    if (activeTab === 'history') return historyStories;
    if (activeTab === 'inprogress') return inProgressStories;
    return [];
  };

  const stories = getContent();

  return (
    <PageShell>
      <div style={{ padding: '40px 48px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 36 }}>
          <h1 style={{
            fontFamily: 'Outfit, sans-serif', fontSize: 36, fontWeight: 900,
            color: '#fff', letterSpacing: '-0.5px', marginBottom: 8,
          }}>
            Your Library
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>
            Your saved stories, listening history, and in-progress series
          </p>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 36, borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 0 }}>
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <motion.button
                key={id}
                onClick={() => setActiveTab(id)}
                whileHover={{ color: '#fff' }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 7,
                  padding: '10px 20px', borderRadius: '12px 12px 0 0',
                  fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  background: active ? 'rgba(168,85,247,0.12)' : 'transparent',
                  border: active ? '1px solid rgba(168,85,247,0.3)' : '1px solid transparent',
                  borderBottom: active ? '1px solid rgba(168,85,247,0.15)' : '1px solid transparent',
                  color: active ? '#a855f7' : 'rgba(255,255,255,0.4)',
                  position: 'relative', bottom: -1,
                  transition: 'all 0.2s',
                }}
              >
                <Icon size={14} />
                {label}
                {id === 'bookmarks' && bookmarks.size > 0 && (
                  <span style={{
                    width: 18, height: 18, borderRadius: '50%',
                    background: '#a855f7', color: '#fff',
                    fontSize: 9, fontWeight: 800,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {bookmarks.size}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {stories.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ textAlign: 'center', padding: '80px 0' }}
            >
              <div style={{ fontSize: 50, marginBottom: 16 }}>
                {activeTab === 'bookmarks' ? '🔖' : activeTab === 'history' ? '📜' : '▶️'}
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>
                {activeTab === 'bookmarks' ? 'No bookmarks yet' :
                 activeTab === 'history' ? 'No listening history yet' :
                 'No stories in progress'}
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.25)', marginBottom: 24 }}>
                {activeTab === 'bookmarks' ? 'Bookmark stories to find them here later' :
                 activeTab === 'history' ? 'Stories you listen to will appear here' :
                 'Start listening to a story to track your progress'}
              </div>
              <Link href="/browse" style={{ textDecoration: 'none' }}>
                <motion.button
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '10px 24px', borderRadius: 14,
                    background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                    border: 'none', cursor: 'pointer',
                    fontSize: 13, fontWeight: 700, color: '#fff',
                  }}
                >
                  Browse Stories
                </motion.button>
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                gap: 24,
              }}
            >
              {stories.map((story, i) => (
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  {activeTab === 'inprogress' ? (
                    <div style={{ position: 'relative' }}>
                      <StoryCard story={story} />
                      {/* Progress bar */}
                      <div style={{
                        marginTop: 6, height: 3, borderRadius: 2,
                        background: 'rgba(255,255,255,0.08)',
                        overflow: 'hidden',
                      }}>
                        <div style={{
                          height: '100%', borderRadius: 2,
                          background: `linear-gradient(90deg, ${GENRE_CONFIG[story.genre]?.color || '#a855f7'}, #22d3ee)`,
                          width: `${Math.random() * 60 + 10}%`,
                        }} />
                      </div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 3, textAlign: 'right' }}>
                        Ep {Math.floor(Math.random() * 5) + 1} of {story.episodeCount}
                      </div>
                    </div>
                  ) : (
                    <StoryCard story={story} />
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageShell>
  );
}
