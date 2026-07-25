import { GraphRepository, GraphData, StoryNode } from './graph.repository';

const repo = new GraphRepository();

// In-memory cache (no Redis needed for demo)
const cache = new Map<string, { data: unknown; expiresAt: number }>();

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data as T;
}

function setCached(key: string, data: unknown, ttlMs = 60_000): void {
  cache.set(key, { data, expiresAt: Date.now() + ttlMs });
}

export class GraphService {
  /**
   * Get initial graph for the canvas — cached for 60s
   */
  async getInitialGraph(limit = 12): Promise<GraphData> {
    const cacheKey = `initial-graph:${limit}`;
    const cached = getCached<GraphData>(cacheKey);
    if (cached) return cached;

    const data = await repo.getInitialGraph(limit);
    setCached(cacheKey, data, 60_000);
    return data;
  }

  /**
   * Expand a node — load neighbors and edges for a story
   */
  async expandNode(storyId: string): Promise<GraphData> {
    const cacheKey = `expand:${storyId}`;
    const cached = getCached<GraphData>(cacheKey);
    if (cached) return cached;

    const data = await repo.expandNode(storyId);
    setCached(cacheKey, data, 120_000);
    return data;
  }

  /**
   * Get full story details for the side panel
   */
  async getStoryDetails(storyId: string) {
    const cacheKey = `story:${storyId}`;
    const cached = getCached<StoryNode>(cacheKey);
    if (cached) return cached;

    const data = await repo.getStoryById(storyId);
    if (data) setCached(cacheKey, data, 300_000);
    return data;
  }

  /**
   * Search stories by query string
   */
  async searchStories(query: string) {
    if (!query || query.trim().length < 2) return [];
    return repo.searchStories(query.trim());
  }

  /**
   * Get graph statistics
   */
  async getGraphStats() {
    const cacheKey = 'graph-stats';
    const cached = getCached<object>(cacheKey);
    if (cached) return cached;

    const data = await repo.getGraphStats();
    setCached(cacheKey, data, 300_000);
    return data;
  }
}
