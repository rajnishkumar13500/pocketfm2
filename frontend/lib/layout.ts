import { StoryNode, GraphEdge } from './api';

export interface PositionMap {
  [id: string]: { x: number; y: number };
}

// Genre cluster target centers for high aesthetic constellation distribution
const GENRE_CENTERS: Record<string, { x: number; y: number }> = {
  Thriller: { x: -480, y: -320 },
  Romance:  { x: 480, y: -320 },
  Fantasy:  { x: -480, y: 320 },
  Drama:    { x: 480, y: 320 },
  Mystery:  { x: 0, y: -580 },
  Horror:   { x: 0, y: 580 },
};

/**
 * Calculates non-overlapping, organic force-directed positions for nodes
 */
export function calculateForceLayout(
  nodes: StoryNode[],
  edges: GraphEdge[],
  existingPositions?: PositionMap
): PositionMap {
  const pos: PositionMap = {};

  if (nodes.length === 0) return pos;

  const genreCounts: Record<string, number> = {};

  // Initialize node coordinates around genre cluster centers
  nodes.forEach((node) => {
    if (existingPositions && existingPositions[node.id]) {
      pos[node.id] = { ...existingPositions[node.id] };
    } else {
      const g = node.genre || 'Drama';
      const center = GENRE_CENTERS[g] || { x: 0, y: 0 };
      const count = genreCounts[g] || 0;
      genreCounts[g] = count + 1;

      const angle = count * 1.35 + (Math.random() * 0.3 - 0.15);
      const dist = 160 + count * 55;

      pos[node.id] = {
        x: center.x + Math.cos(angle) * dist,
        y: center.y + Math.sin(angle) * dist,
      };
    }
  });

  // Force simulation parameters
  const MIN_DIST = 260; // Card width + margin to strictly prevent overlap
  const ITERATIONS = 140;
  const REPULSION = 22000;
  const ATTRACTION = 0.045;
  const GENRE_GRAVITY = 0.025;

  for (let iter = 0; iter < ITERATIONS; iter++) {
    const tempFactor = Math.pow(1 - iter / ITERATIONS, 1.4);

    // 1. Repulsion & Collision between all pairs
    for (let i = 0; i < nodes.length; i++) {
      const idA = nodes[i].id;
      const pA = pos[idA];

      for (let j = i + 1; j < nodes.length; j++) {
        const idB = nodes[j].id;
        const pB = pos[idB];

        let dx = pB.x - pA.x;
        let dy = pB.y - pA.y;
        let dist = Math.sqrt(dx * dx + dy * dy) || 1;

        // Base Repulsion
        let force = (REPULSION / (dist * dist)) * tempFactor;

        // Strict Collision force if under MIN_DIST
        if (dist < MIN_DIST) {
          const overlap = MIN_DIST - dist;
          force += overlap * 0.95 * tempFactor;
        }

        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;

        pA.x -= fx;
        pA.y -= fy;
        pB.x += fx;
        pB.y += fy;
      }
    }

    // 2. Attraction along connected edges
    edges.forEach((edge) => {
      const pA = pos[edge.source];
      const pB = pos[edge.target];
      if (!pA || !pB) return;

      const dx = pB.x - pA.x;
      const dy = pB.y - pA.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;

      const delta = dist - 250;
      const force = delta * ATTRACTION * tempFactor;

      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;

      pA.x += fx;
      pA.y += fy;
      pB.x -= fx;
      pB.y -= fy;
    });

    // 3. Attraction to Genre Center
    nodes.forEach((node) => {
      const p = pos[node.id];
      const gCenter = GENRE_CENTERS[node.genre] || { x: 0, y: 0 };

      p.x += (gCenter.x - p.x) * GENRE_GRAVITY * tempFactor;
      p.y += (gCenter.y - p.y) * GENRE_GRAVITY * tempFactor;
    });
  }

  return pos;
}
