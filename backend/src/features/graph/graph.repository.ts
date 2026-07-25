import { Session } from 'neo4j-driver';
import { getNeo4jSession } from '../../infrastructure/neo4j.client';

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
  mood: string[];
  audienceAge: string;
  year: number;
  language: string;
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

function toNum(val: any): number {
  if (val === null || val === undefined) return 0;
  if (typeof val === 'number') return val;
  if (typeof val === 'object' && 'low' in val && typeof val.low === 'number') {
    return val.low;
  }
  const parsed = Number(val);
  return isNaN(parsed) ? 0 : parsed;
}

function sanitizeStoryNode(n: any): StoryNode {
  if (!n) return n;
  return {
    ...n,
    episodeCount: toNum(n.episodeCount),
    ratingCount: toNum(n.ratingCount),
    year: toNum(n.year),
    rating: typeof n.rating === 'number' ? n.rating : toNum(n.rating),
  };
}

export class GraphRepository {
  /**
   * Fetch the initial graph — top N stories by rating with their relationships
   */
  async getInitialGraph(limit = 12): Promise<GraphData> {
    const session = getNeo4jSession();
    try {
      const result = await session.run(
        `
        MATCH (s:Story)
        WITH s ORDER BY s.rating DESC LIMIT toInteger($limit)
        WITH collect(s) AS stories
        UNWIND stories AS s
        OPTIONAL MATCH (s)-[r]->(s2:Story)
        WHERE s2 IN stories
        RETURN 
          collect(DISTINCT {
            id: s.id,
            title: s.title,
            synopsis: s.synopsis,
            genre: s.genre,
            tone: s.tone,
            pacing: s.pacing,
            episodeCount: s.episodeCount,
            totalDuration: s.totalDuration,
            rating: s.rating,
            ratingCount: s.ratingCount,
            coverGradient: s.coverGradient,
            accentColor: s.accentColor,
            mood: s.mood,
            audienceAge: s.audienceAge,
            year: s.year,
            language: s.language
          }) AS nodes,
          collect(DISTINCT CASE WHEN r IS NOT NULL THEN {
            source: s.id,
            target: s2.id,
            type: type(r),
            score: r.score,
            reason: r.reason
          } END) AS edges
        `,
        { limit: limit }
      );

      const record = result.records[0];
      if (!record) return { nodes: [], edges: [] };

      const rawNodes = record.get('nodes') as StoryNode[];
      const nodes = rawNodes.map(sanitizeStoryNode);
      const rawEdges = record.get('edges') as (GraphEdge | null)[];
      const edges = rawEdges.filter((e): e is GraphEdge => e !== null && e.source !== null);

      return { nodes, edges };
    } finally {
      await session.close();
    }
  }

  /**
   * Expand a node — get all neighbors of a story with their relationships
   */
  async expandNode(storyId: string, depth = 1): Promise<GraphData> {
    const session = getNeo4jSession();
    try {
      const result = await session.run(
        `
        MATCH (center:Story {id: $storyId})
        OPTIONAL MATCH (center)-[r]-(neighbor:Story)
        RETURN
          collect(DISTINCT {
            id: neighbor.id,
            title: neighbor.title,
            synopsis: neighbor.synopsis,
            genre: neighbor.genre,
            tone: neighbor.tone,
            pacing: neighbor.pacing,
            episodeCount: neighbor.episodeCount,
            totalDuration: neighbor.totalDuration,
            rating: neighbor.rating,
            ratingCount: neighbor.ratingCount,
            coverGradient: neighbor.coverGradient,
            accentColor: neighbor.accentColor,
            mood: neighbor.mood,
            audienceAge: neighbor.audienceAge,
            year: neighbor.year,
            language: neighbor.language
          }) AS neighbors,
          collect(DISTINCT {
            source: CASE WHEN startNode(r).id = $storyId THEN $storyId ELSE neighbor.id END,
            target: CASE WHEN startNode(r).id = $storyId THEN neighbor.id ELSE $storyId END,
            type: type(r),
            score: r.score,
            reason: r.reason
          }) AS edges
        `,
        { storyId }
      );

      const record = result.records[0];
      if (!record) return { nodes: [], edges: [] };

      const neighbors = (record.get('neighbors') as StoryNode[])
        .filter(n => n && n.id !== null)
        .map(sanitizeStoryNode);
      const edges = (record.get('edges') as GraphEdge[]).filter(e => e.source !== null && e.target !== null);

      return { nodes: neighbors, edges };
    } finally {
      await session.close();
    }
  }

  /**
   * Get a single story by ID with its metadata and neighbor count
   */
  async getStoryById(storyId: string): Promise<(StoryNode & { neighborCount: number; themes: string[]; emotions: string[] }) | null> {
    const session = getNeo4jSession();
    try {
      const result = await session.run(
        `
        MATCH (s:Story {id: $storyId})
        OPTIONAL MATCH (s)-[:HAS_THEME]->(t:Theme)
        OPTIONAL MATCH (s)-[:HAS_EMOTION]->(e:Emotion)
        OPTIONAL MATCH (s)-[r]-(neighbor:Story)
        RETURN 
          s {
            .id, .title, .synopsis, .genre, .tone, .pacing,
            .episodeCount, .totalDuration, .rating, .ratingCount,
            .coverGradient, .accentColor, .mood, .audienceAge, .year, .language
          } AS story,
          collect(DISTINCT t.name) AS themes,
          collect(DISTINCT e.name) AS emotions,
          count(DISTINCT neighbor) AS neighborCount
        `,
        { storyId }
      );

      if (result.records.length === 0) return null;

      const record = result.records[0];
      const rawStory = record.get('story') as StoryNode;
      const rawNeighborCount = record.get('neighborCount');
      return {
        ...sanitizeStoryNode(rawStory),
        themes: record.get('themes') as string[],
        emotions: record.get('emotions') as string[],
        neighborCount: toNum(rawNeighborCount),
      };
    } finally {
      await session.close();
    }
  }

  /**
   * Search stories by title or genre
   */
  async searchStories(query: string, limit = 10): Promise<StoryNode[]> {
    const session = getNeo4jSession();
    try {
      const result = await session.run(
        `
        MATCH (s:Story)
        WHERE toLower(s.title) CONTAINS toLower($query)
           OR toLower(s.genre) CONTAINS toLower($query)
           OR toLower(s.tone) CONTAINS toLower($query)
           OR ANY(m IN s.mood WHERE toLower(m) CONTAINS toLower($query))
        RETURN s {
          .id, .title, .synopsis, .genre, .tone, .pacing,
          .episodeCount, .totalDuration, .rating, .ratingCount,
          .coverGradient, .accentColor, .mood, .audienceAge, .year, .language
        } AS story
        ORDER BY s.rating DESC
        LIMIT toInteger($limit)
        `,
        { query, limit }
      );

      return result.records.map(r => sanitizeStoryNode(r.get('story')));
    } finally {
      await session.close();
    }
  }

  /**
   * Get full graph stats
   */
  async getGraphStats(): Promise<{ storyCount: number; edgeCount: number; genreCount: number }> {
    const session = getNeo4jSession();
    try {
      const result = await session.run(`
        MATCH (s:Story) WITH count(s) AS storyCount
        MATCH ()-[r:SIMILAR_TO|SIMILAR_TONE|SIMILAR_PACING|SAME_AUDIENCE]->()
        WITH storyCount, count(r) AS edgeCount
        MATCH (g:Genre) 
        RETURN storyCount, edgeCount, count(g) AS genreCount
      `);
      const record = result.records[0];
      return {
        storyCount: record.get('storyCount').toNumber?.() ?? record.get('storyCount'),
        edgeCount: record.get('edgeCount').toNumber?.() ?? record.get('edgeCount'),
        genreCount: record.get('genreCount').toNumber?.() ?? record.get('genreCount'),
      };
    } finally {
      await session.close();
    }
  }
}
