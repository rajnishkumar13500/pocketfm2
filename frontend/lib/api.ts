import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
const AI_URL = process.env.NEXT_PUBLIC_AI_SERVICE_URL || 'http://localhost:8000';

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

export const aiApi = axios.create({
  baseURL: AI_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// ─── Types ────────────────────────────────────────────────────────────────────

export interface StoryNode {
  id: string;
  title: string;
  synopsis: string;
  genre: string;
  tone: string;
  pacing: string;
  episodeCount: number;
  totalDuration: string;
  rating: number;
  ratingCount: number;
  coverGradient: string;
  accentColor: string;
  imageUrl?: string;
  mood: string[];
  audienceAge: string;
  year: number;
  language: string;
}

export interface StoryDetail extends StoryNode {
  themes: string[];
  emotions: string[];
  neighborCount: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  type: string;
  score: number;
  reason: string;
}

export interface GraphData {
  nodes: StoryNode[];
  edges: GraphEdge[];
}

export interface Episode {
  id: string;
  storyId: string;
  number: number;
  title: string;
  duration: string;
  isLocked: boolean;
  synopsis: string;
}

function toNum(val: any): number {
  if (val === null || val === undefined) return 0;
  if (typeof val === 'number') return val;
  if (typeof val === 'object' && 'low' in val && typeof val.low === 'number') {
    return val.low;
  }
  const parsed = Number(val);
  return isNaN(parsed) ? 0 : parsed;
}

import storyImagesMap from '../public/story_images.json';

export function sanitizeStoryNode<T extends StoryNode>(node: T): T {
  if (!node) return node;
  const mappedImage = (storyImagesMap as Record<string, string>)[node.id];
  // Prefer WebP, fall back to the mapped image, then SVG placeholder
  const resolvedUrl = mappedImage?.replace(/\.svg$/, '.webp') ||
    mappedImage ||
    node.imageUrl ||
    `/covers/${node.id}.webp`;
  return {
    ...node,
    episodeCount: toNum(node.episodeCount),
    ratingCount: toNum(node.ratingCount),
    year: toNum(node.year),
    rating: typeof node.rating === 'number' ? node.rating : toNum(node.rating),
    neighborCount: 'neighborCount' in node ? toNum((node as any).neighborCount) : undefined,
    imageUrl: resolvedUrl,
  };
}


// ─── Graph API ────────────────────────────────────────────────────────────────

export const graphApi = {
  getInitialGraph: async (limit = 12): Promise<GraphData> => {
    const res = await api.get(`/graph?limit=${limit}`);
    const data = res.data.data;
    if (data && data.nodes) {
      data.nodes = data.nodes.map(sanitizeStoryNode);
    }
    return data;
  },

  expandNode: async (storyId: string): Promise<GraphData> => {
    const res = await api.get(`/graph/expand/${storyId}`);
    const data = res.data.data;
    if (data && data.nodes) {
      data.nodes = data.nodes.map(sanitizeStoryNode);
    }
    return data;
  },

  getStoryDetails: async (storyId: string): Promise<StoryDetail> => {
    const res = await api.get(`/graph/story/${storyId}`);
    return sanitizeStoryNode(res.data.data);
  },

  searchStories: async (query: string): Promise<GraphData> => {
    const res = await api.get(`/graph/search?q=${encodeURIComponent(query)}`);
    return {
      nodes: (res.data.data || []).map(sanitizeStoryNode),
      edges: [],
    };
  },

  getStats: async () => {
    const res = await api.get('/graph/stats');
    return res.data.data;
  },

  // Extended for platform pages — with mock fallback
  getFeaturedStories: async (): Promise<StoryNode[]> => {
    try {
      const res = await api.get('/graph?limit=30');
      const nodes: StoryNode[] = (res.data.data?.nodes || []).map(sanitizeStoryNode);
      return nodes.slice(0, 8);
    } catch {
      return MOCK_STORIES.slice(0, 8);
    }
  },

  getTrendingStories: async (): Promise<StoryNode[]> => {
    try {
      const res = await api.get('/graph?limit=30');
      const nodes: StoryNode[] = (res.data.data?.nodes || []).map(sanitizeStoryNode);
      return [...nodes].sort((a, b) => b.rating - a.rating).slice(0, 10);
    } catch {
      return MOCK_STORIES.slice(0, 10);
    }
  },

  getStoriesByGenre: async (genre: string, limit = 10): Promise<StoryNode[]> => {
    try {
      const res = await api.get(`/graph?limit=60`);
      const nodes: StoryNode[] = (res.data.data?.nodes || []).map(sanitizeStoryNode);
      const filtered = nodes.filter((n) => n.genre === genre);
      return filtered.length > 0 ? filtered.slice(0, limit) : MOCK_STORIES.filter((s) => s.genre === genre).slice(0, limit);
    } catch {
      return MOCK_STORIES.filter((s) => s.genre === genre).slice(0, limit);
    }
  },

  getAllStories: async (page = 1, genre?: string, sort = 'rating'): Promise<StoryNode[]> => {
    try {
      const res = await api.get('/graph?limit=60');
      let nodes: StoryNode[] = (res.data.data?.nodes || []).map(sanitizeStoryNode);
      if (genre) nodes = nodes.filter((n) => n.genre === genre);
      if (sort === 'rating') nodes.sort((a, b) => b.rating - a.rating);
      else if (sort === 'recent') nodes.sort((a, b) => b.year - a.year);
      const pageSize = 20;
      return nodes.slice((page - 1) * pageSize, page * pageSize);
    } catch {
      let stories = [...MOCK_STORIES];
      if (genre) stories = stories.filter((s) => s.genre === genre);
      return stories;
    }
  },

  getEpisodes: async (storyId: string): Promise<Episode[]> => {
    // Mock episodes based on episodeCount from story detail
    try {
      const story = await graphApi.getStoryDetails(storyId);
      return generateEpisodes(storyId, story.episodeCount || 12);
    } catch {
      return generateEpisodes(storyId, 12);
    }
  },

  getSimilarStories: async (storyId: string): Promise<StoryNode[]> => {
    try {
      const res = await api.get(`/graph/expand/${storyId}`);
      const nodes: StoryNode[] = (res.data.data?.nodes || []).map(sanitizeStoryNode);
      return nodes.filter((n) => n.id !== storyId).slice(0, 8);
    } catch {
      return MOCK_STORIES.slice(0, 6);
    }
  },
};

// ─── AI API ───────────────────────────────────────────────────────────────────

export const aiApiClient = {
  chat: async (message: string, history: Array<{role: string; content: string}> = []) => {
    const res = await aiApi.post('/ai/chat', { message, history });
    return res.data.data;
  },

  explainConnection: async (storyA: StoryNode, storyB: StoryNode) => {
    const res = await aiApi.post('/ai/explain-connection', { story_a: storyA, story_b: storyB });
    return res.data.data;
  },
};

// ─── Genre Colors ────────────────────────────────────────────────────────────

export const GENRE_CONFIG: Record<string, { color: string; bg: string; emoji: string }> = {
  Thriller: { color: '#e94560', bg: 'rgba(233, 69, 96, 0.15)', emoji: '🔪' },
  Romance:  { color: '#f472b6', bg: 'rgba(244, 114, 182, 0.15)', emoji: '💕' },
  Fantasy:  { color: '#a855f7', bg: 'rgba(168, 85, 247, 0.15)', emoji: '⚔️' },
  Mystery:  { color: '#6366f1', bg: 'rgba(99, 102, 241, 0.15)', emoji: '🔍' },
  Drama:    { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)', emoji: '🎭' },
  Horror:   { color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)', emoji: '👻' },
};

export const EDGE_COLORS: Record<string, string> = {
  SIMILAR_TO:       '#7c3aed',
  SIMILAR_TONE:     '#06b6d4',
  SIMILAR_PACING:   '#f59e0b',
  SAME_AUDIENCE:    '#10b981',
  HAS_THEME:        '#ec4899',
  SAME_UNIVERSE:    '#6366f1',
  PREQUEL_OF:       '#8b5cf6',
  SPINOFF_OF:       '#a78bfa',
  CONTINUES_AFTER:  '#c4b5fd',
};

export const EDGE_LABELS: Record<string, string> = {
  SIMILAR_TO:       'Similar',
  SIMILAR_TONE:     'Same Tone',
  SIMILAR_PACING:   'Same Pacing',
  SAME_AUDIENCE:    'Same Audience',
  HAS_THEME:        'Shared Theme',
  SAME_UNIVERSE:    'Same Universe',
  PREQUEL_OF:       'Prequel',
  SPINOFF_OF:       'Spinoff',
  CONTINUES_AFTER:  'Sequel',
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateEpisodes(storyId: string, count: number): Episode[] {
  const titles = [
    'The Beginning', 'Dark Secrets', 'Broken Promises', 'The Turning Point',
    'Shadows Emerge', 'A New Alliance', 'Betrayal', 'The Truth Unravels',
    'Final Gambit', 'The Last Stand', 'Aftermath', 'New Dawn',
    'Hidden Past', 'Shattered Trust', 'Redemption', 'The Reckoning',
    'Blood Ties', 'The Price of Power', 'Lost and Found', 'End of the Road',
  ];
  return Array.from({ length: count }, (_, i) => ({
    id: `${storyId}-ep-${i + 1}`,
    storyId,
    number: i + 1,
    title: titles[i % titles.length],
    duration: `${Math.floor(Math.random() * 15 + 8)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
    isLocked: i >= 3,
    synopsis: `Episode ${i + 1} takes the story deeper into the mysteries and conflicts that define this gripping narrative.`,
  }));
}

// ─── Mock Story Data ──────────────────────────────────────────────────────────

export const MOCK_STORIES: StoryNode[] = [
  {
    id: 'mock-1', title: 'The Hidden Heir', synopsis: 'A secret prince discovers his birthright in a kingdom torn by war.', genre: 'Fantasy', tone: 'Epic', pacing: 'Fast', episodeCount: 48, totalDuration: '12h 30m', rating: 4.8, ratingCount: 12400, coverGradient: 'linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)', accentColor: '#a855f7', imageUrl: '/cover_hidden_heir.png', mood: ['Epic', 'Adventurous'], audienceAge: '18+', year: 2024, language: 'English',
  },
  {
    id: 'mock-2', title: 'Crimson Oath', synopsis: 'Two rival gangs form an uneasy truce when a common enemy emerges.', genre: 'Thriller', tone: 'Dark', pacing: 'Fast', episodeCount: 36, totalDuration: '9h 15m', rating: 4.7, ratingCount: 9800, coverGradient: 'linear-gradient(135deg, #e94560 0%, #7c3aed 100%)', accentColor: '#e94560', imageUrl: '/cover_crimson_oath.png', mood: ['Tense', 'Gritty'], audienceAge: '18+', year: 2024, language: 'English',
  },
  {
    id: 'mock-3', title: 'Midnight Rose', synopsis: 'A surgeon and a detective fall in love while hunting a serial killer.', genre: 'Romance', tone: 'Romantic', pacing: 'Medium', episodeCount: 52, totalDuration: '14h 00m', rating: 4.9, ratingCount: 18500, coverGradient: 'linear-gradient(135deg, #f472b6 0%, #e94560 100%)', accentColor: '#f472b6', imageUrl: '/cover_midnight_rose.png', mood: ['Romantic', 'Suspenseful'], audienceAge: '18+', year: 2024, language: 'English',
  },
  {
    id: 'mock-4', title: 'The Forgotten Case', synopsis: 'A retired detective is called back for one last unsolvable mystery.', genre: 'Mystery', tone: 'Suspenseful', pacing: 'Slow', episodeCount: 28, totalDuration: '7h 20m', rating: 4.6, ratingCount: 7200, coverGradient: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)', accentColor: '#6366f1', imageUrl: '/cover_forgotten_case.png', mood: ['Mysterious', 'Tense'], audienceAge: '16+', year: 2023, language: 'English',
  },
  {
    id: 'mock-5', title: 'Shattered Vows', synopsis: 'A marriage collapses under the weight of buried secrets and old flames.', genre: 'Drama', tone: 'Emotional', pacing: 'Slow', episodeCount: 42, totalDuration: '11h 00m', rating: 4.5, ratingCount: 10300, coverGradient: 'linear-gradient(135deg, #f59e0b 0%, #e94560 100%)', accentColor: '#f59e0b', mood: ['Emotional', 'Intense'], audienceAge: '18+', year: 2024, language: 'English',
  },
  {
    id: 'mock-6', title: 'Dark Whispers', synopsis: 'A haunted house holds the key to a family\'s cursed legacy.', genre: 'Horror', tone: 'Dark', pacing: 'Slow', episodeCount: 24, totalDuration: '6h 40m', rating: 4.4, ratingCount: 5600, coverGradient: 'linear-gradient(135deg, #10b981 0%, #065f46 100%)', accentColor: '#10b981', imageUrl: '/cover_dark_whispers.png', mood: ['Scary', 'Eerie'], audienceAge: '18+', year: 2023, language: 'English',
  },
  {
    id: 'mock-7', title: 'Kingdom of Lies', synopsis: 'A queen must navigate a court of traitors to save her kingdom.', genre: 'Fantasy', tone: 'Epic', pacing: 'Medium', episodeCount: 60, totalDuration: '16h 00m', rating: 4.7, ratingCount: 14200, coverGradient: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)', accentColor: '#7c3aed', imageUrl: '/cover_hidden_heir.png', mood: ['Epic', 'Political'], audienceAge: '16+', year: 2024, language: 'English',
  },
  {
    id: 'mock-8', title: 'The Last Detective', synopsis: 'In a futuristic city, the last human detective hunts an AI killer.', genre: 'Thriller', tone: 'Dark', pacing: 'Fast', episodeCount: 32, totalDuration: '8h 30m', rating: 4.6, ratingCount: 8900, coverGradient: 'linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)', accentColor: '#06b6d4', imageUrl: '/cover_crimson_oath.png', mood: ['Tense', 'Futuristic'], audienceAge: '18+', year: 2024, language: 'English',
  },
  {
    id: 'mock-9', title: 'Stolen Hearts', synopsis: 'A thief falls for the woman he was hired to rob.', genre: 'Romance', tone: 'Playful', pacing: 'Fast', episodeCount: 38, totalDuration: '10h 00m', rating: 4.8, ratingCount: 16000, coverGradient: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)', accentColor: '#ec4899', imageUrl: '/cover_stolen_hearts.png', mood: ['Fun', 'Romantic'], audienceAge: '16+', year: 2024, language: 'English',
  },
  {
    id: 'mock-10', title: 'The Echoing Dark', synopsis: 'A psychologist descends into madness investigating a supernatural cult.', genre: 'Horror', tone: 'Disturbing', pacing: 'Medium', episodeCount: 20, totalDuration: '5h 30m', rating: 4.3, ratingCount: 4100, coverGradient: 'linear-gradient(135deg, #1f2937 0%, #10b981 100%)', accentColor: '#059669', mood: ['Disturbing', 'Psychological'], audienceAge: '18+', year: 2023, language: 'English',
  },
  {
    id: 'mock-11', title: 'Empire of Dust', synopsis: 'A general betrayed by his emperor fights to reclaim his honor.', genre: 'Drama', tone: 'Epic', pacing: 'Medium', episodeCount: 44, totalDuration: '11h 40m', rating: 4.6, ratingCount: 9100, coverGradient: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)', accentColor: '#d97706', mood: ['Dramatic', 'Honorable'], audienceAge: '16+', year: 2023, language: 'English',
  },
  {
    id: 'mock-12', title: 'Vanished', synopsis: 'A woman investigates the mysterious disappearance of her twin sister.', genre: 'Mystery', tone: 'Suspenseful', pacing: 'Fast', episodeCount: 30, totalDuration: '7h 50m', rating: 4.7, ratingCount: 11200, coverGradient: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', accentColor: '#4f46e5', mood: ['Suspenseful', 'Emotional'], audienceAge: '16+', year: 2024, language: 'English',
  },
];
