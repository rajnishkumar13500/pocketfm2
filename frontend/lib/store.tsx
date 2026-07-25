'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { StoryNode } from './api';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface PlayingStory {
  story: StoryNode;
  episodeIndex: number;
  progress: number; // 0-1
  isPlaying: boolean;
}

interface StoreState {
  playing: PlayingStory | null;
  bookmarks: Set<string>;
  history: string[];
  recentlyViewed: StoryNode[];
}

interface StoreActions {
  playStory: (story: StoryNode, episodeIndex?: number) => void;
  togglePlay: () => void;
  stopPlaying: () => void;
  setProgress: (progress: number) => void;
  toggleBookmark: (storyId: string) => void;
  isBookmarked: (storyId: string) => boolean;
  addToHistory: (story: StoryNode) => void;
  addToRecentlyViewed: (story: StoryNode) => void;
}

type StoreContextType = StoreState & StoreActions;

// ─── Context ──────────────────────────────────────────────────────────────────

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState<PlayingStory | null>(null);
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());
  const [history, setHistory] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<StoryNode[]>([]);

  const playStory = useCallback((story: StoryNode, episodeIndex = 0) => {
    setPlaying({ story, episodeIndex, progress: 0, isPlaying: true });
    addToHistory(story);
  }, []);

  const togglePlay = useCallback(() => {
    setPlaying((prev) => prev ? { ...prev, isPlaying: !prev.isPlaying } : prev);
  }, []);

  const stopPlaying = useCallback(() => setPlaying(null), []);

  const setProgress = useCallback((progress: number) => {
    setPlaying((prev) => prev ? { ...prev, progress } : prev);
  }, []);

  const toggleBookmark = useCallback((storyId: string) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(storyId)) next.delete(storyId);
      else next.add(storyId);
      return next;
    });
  }, []);

  const isBookmarked = useCallback((storyId: string) => bookmarks.has(storyId), [bookmarks]);

  const addToHistory = useCallback((story: StoryNode) => {
    setHistory((prev) => [story.id, ...prev.filter((id) => id !== story.id)].slice(0, 50));
  }, []);

  const addToRecentlyViewed = useCallback((story: StoryNode) => {
    setRecentlyViewed((prev) => [story, ...prev.filter((s) => s.id !== story.id)].slice(0, 20));
  }, []);

  return (
    <StoreContext.Provider value={{
      playing, bookmarks, history, recentlyViewed,
      playStory, togglePlay, stopPlaying, setProgress,
      toggleBookmark, isBookmarked, addToHistory, addToRecentlyViewed,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
