'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  Panel,
  ReactFlowProvider,
  useReactFlow,
  BackgroundVariant,
  useViewport,
} from '@xyflow/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { graphApi, StoryNode as StoryType, GraphEdge, GENRE_CONFIG, EDGE_COLORS } from '@/lib/api';
import StoryNodeComponent from './StoryNode';
import AnimatedEdge from './EdgeLabel';
import StoryDetailPanel from '../panels/StoryDetailPanel';
import RelatedNodesPanel from '../panels/RelatedNodesPanel';
import TopBar from '../ui/TopBar';

const nodeTypes = { story: StoryNodeComponent };
const edgeTypes = { animated: AnimatedEdge };

// Max related nodes highlighted on focus
const MAX_RELATED = 5;
// Camera zoom for single-click explore (keeps cards readable)
const EXPLORE_ZOOM = 0.72;
// Camera zoom for deep view (double-click)
const DEEP_ZOOM = 1.52;

// ─── Genre cluster centers ────────────────────────────────────────────────────
const GENRE_CENTERS: Record<string, { x: number; y: number }> = {
  Thriller: { x: -1350, y: -680 },
  Romance:  { x:  1350, y: -680 },
  Fantasy:  { x: -1350, y:  680 },
  Drama:    { x:  1350, y:  680 },
  Mystery:  { x:  0,    y: -1100 },
  Horror:   { x:  0,    y:  1100 },
};

// ─── Build full overview layout ───────────────────────────────────────────────
function buildOverviewLayout(
  stories: StoryType[],
  rawEdges: GraphEdge[],
  onSelect: (id: string) => void,
  onDbl: (id: string) => void,
  onOpenStory: (id: string) => void,
): { nodes: Node[]; edges: Edge[] } {
  const genreIdx: Record<string, number> = {};
  const pos: Record<string, { x: number; y: number }> = {};

  stories.forEach((s) => {
    const g = s.genre;
    const i = genreIdx[g] ?? 0;
    genreIdx[g] = i + 1;
    const c = GENRE_CENTERS[g] || { x: 0, y: 0 };
    const angle = i * 2.399963;
    const r = 80 + Math.sqrt(i) * 178;
    pos[s.id] = { x: c.x + Math.cos(angle) * r, y: c.y + Math.sin(angle) * r };
  });

  // Repulsion
  const ids = stories.map((s) => s.id);
  for (let it = 0; it < 80; it++) {
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = pos[ids[i]]; const b = pos[ids[j]];
        if (!a || !b) continue;
        const dx = b.x - a.x; const dy = b.y - a.y;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        const MIN = 268;
        if (d < MIN) {
          const f = ((MIN - d) / d) * 0.48;
          a.x -= dx * f * 0.5; a.y -= dy * f * 0.5;
          b.x += dx * f * 0.5; b.y += dy * f * 0.5;
        }
      }
    }
  }

  const nodes: Node[] = stories.map((s) => ({
    id: s.id, type: 'story',
    position: { x: (pos[s.id]?.x ?? 0) - 96, y: (pos[s.id]?.y ?? 0) - 110 },
    data: { ...s, isOverview: true, isFocused: false, isOrbiting: false, isDimmed: false, isDeepView: false, onSelect, onDoubleClick: onDbl, onOpenStory },
    draggable: true,
  }));

  const seen = new Set<string>();
  const edges: Edge[] = rawEdges
    .filter((e) => e.source && e.target && e.source !== e.target)
    .filter((e) => { const k = [e.source, e.target].sort().join('|'); if (seen.has(k)) return false; seen.add(k); return true; })
    .map((e) => ({
      id: `e-${e.source}-${e.type}-${e.target}`,
      source: e.source, target: e.target, type: 'animated',
      data: { type: e.type, score: e.score, reason: e.reason, isHighlighted: false, isDimmed: false, isDotted: false },
      style: { stroke: EDGE_COLORS[e.type] || '#7c3aed' }, animated: false,
    }));

  return { nodes, edges };
}

// ─── Genre nebula ─────────────────────────────────────────────────────────────
const GENRE_NEBULA: Record<string, { c1: string; c2: string; c3: string }> = {
  Romance:  { c1: 'rgba(244,114,182,0.10)', c2: 'rgba(236,72,153,0.07)',  c3: 'rgba(190,24,93,0.05)'  },
  Thriller: { c1: 'rgba(239,68,68,0.09)',   c2: 'rgba(185,28,28,0.06)',   c3: 'rgba(127,29,29,0.04)'  },
  Fantasy:  { c1: 'rgba(168,85,247,0.10)',  c2: 'rgba(124,58,237,0.07)',  c3: 'rgba(76,29,149,0.04)'  },
  Mystery:  { c1: 'rgba(99,102,241,0.09)',  c2: 'rgba(67,56,202,0.06)',   c3: 'rgba(49,46,129,0.04)'  },
  Drama:    { c1: 'rgba(251,191,36,0.08)',  c2: 'rgba(217,119,6,0.06)',   c3: 'rgba(146,64,14,0.04)'  },
  Horror:   { c1: 'rgba(34,197,94,0.09)',   c2: 'rgba(16,185,129,0.06)', c3: 'rgba(4,120,87,0.04)'   },
};

function DynamicBackground({ genre }: { genre: string | null }) {
  const { zoom } = useViewport();
  const n = genre ? GENRE_NEBULA[genre] : null;
  const isClose = zoom > 1.05;

  return (
    <>
      <Background
        variant={isClose ? BackgroundVariant.Lines : BackgroundVariant.Dots}
        gap={isClose ? 26 : 36} size={1}
        color={isClose ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.07)'}
      />
      <AnimatePresence>
        {n && (
          <motion.div key={genre}
            style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 1.1 }}
          >
            <div style={{ position: 'absolute', inset: 0, background:
              `radial-gradient(ellipse 70% 55% at 20% 30%, ${n.c1} 0%, transparent 65%),
               radial-gradient(ellipse 50% 45% at 80% 70%, ${n.c2} 0%, transparent 60%),
               radial-gradient(ellipse 40% 50% at 55% 50%, ${n.c3} 0%, transparent 55%)` }} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Utility — get top N related IDs sorted by edge score ────────────────────
function getTopRelated(focusedId: string, allEdges: GraphEdge[], n = MAX_RELATED): string[] {
  const map = new Map<string, number>();
  allEdges.forEach((e) => {
    const other = e.source === focusedId ? e.target : e.target === focusedId ? e.source : null;
    if (!other) return;
    const prev = map.get(other) ?? 0;
    map.set(other, Math.max(prev, e.score ?? 0));
  });
  return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([id]) => id);
}

// ─── Deep View Navigation Bar ─────────────────────────────────────────────────
function DeepViewBar({
  deepViewList, deepViewIndex, onPrev, onNext, onBack, allStories,
}: {
  deepViewList: string[];
  deepViewIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onBack: () => void;
  allStories: StoryType[];
}) {
  const currentId = deepViewList[deepViewIndex];
  const current = allStories.find((s) => s.id === currentId);
  const cfg = GENRE_CONFIG[current?.genre ?? ''] || { color: '#7c3aed', emoji: '📖' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 10px', borderRadius: 40,
        background: 'rgba(6,6,15,0.97)',
        border: `1px solid ${cfg.color}55`,
        boxShadow: `0 0 28px ${cfg.color}20, 0 8px 32px rgba(0,0,0,0.8)`,
        backdropFilter: 'blur(32px)',
      }}
    >
      {/* Back button */}
      <motion.button onClick={onBack}
        style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 11px', borderRadius: 30, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer', color: 'rgba(255,255,255,0.7)' }}
        whileHover={{ background: 'rgba(255,255,255,0.14)', transition: { duration: 0.15 } }}
        whileTap={{ scale: 0.94 }}
      >
        <ArrowLeft size={12} /> <span style={{ fontSize: 11, fontWeight: 600 }}>Back</span>
      </motion.button>

      {/* Divider */}
      <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.12)' }} />

      {/* Prev */}
      <motion.button onClick={onPrev} disabled={deepViewIndex === 0}
        style={{ padding: '5px 9px', borderRadius: 30, background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', cursor: deepViewIndex === 0 ? 'not-allowed' : 'pointer', opacity: deepViewIndex === 0 ? 0.3 : 0.8, color: 'rgba(255,255,255,0.8)' }}
        whileHover={deepViewIndex > 0 ? { background: 'rgba(255,255,255,0.1)', transition: { duration: 0.12 } } : {}}
        whileTap={deepViewIndex > 0 ? { scale: 0.92 } : {}}
      >
        <ChevronLeft size={14} />
      </motion.button>

      {/* Counter + current story */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '0 4px' }}>
        <span style={{ fontSize: 14 }}>{cfg.emoji}</span>
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: cfg.color, maxWidth: 130, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: 'Outfit, sans-serif' }}>
            {current?.title ?? '…'}
          </div>
          <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>
            {deepViewIndex + 1} / {deepViewList.length}
          </div>
        </div>
      </div>

      {/* Next */}
      <motion.button onClick={onNext} disabled={deepViewIndex === deepViewList.length - 1}
        style={{ padding: '5px 9px', borderRadius: 30, background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', cursor: deepViewIndex >= deepViewList.length - 1 ? 'not-allowed' : 'pointer', opacity: deepViewIndex >= deepViewList.length - 1 ? 0.3 : 0.8, color: 'rgba(255,255,255,0.8)' }}
        whileHover={deepViewIndex < deepViewList.length - 1 ? { background: 'rgba(255,255,255,0.1)', transition: { duration: 0.12 } } : {}}
        whileTap={deepViewIndex < deepViewList.length - 1 ? { scale: 0.92 } : {}}
      >
        <ChevronRight size={14} />
      </motion.button>
    </motion.div>
  );
}

// ─── Main Canvas ──────────────────────────────────────────────────────────────
function GraphCanvasContent({ voiceGenre, voiceFocus }: { voiceGenre?: string; voiceFocus?: boolean }) {
  const reactFlow = useReactFlow();
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  const [focusedId, setFocusedId]           = useState<string | null>(null);
  const [selectedGenre, setSelectedGenre]   = useState<string | null>(null);
  const [isDeepView, setIsDeepView]         = useState(false);
  // Deep view navigation
  const [deepViewList, setDeepViewList]     = useState<string[]>([]);
  const [deepViewIndex, setDeepViewIndex]   = useState(0);
  const [loading, setLoading]               = useState(true);

  const allStoriesRef = useRef<StoryType[]>([]);
  const allEdgesRef   = useRef<GraphEdge[]>([]);
  // Preserves the "parent" focused node before entering deep-view navigation
  const deepViewParentRef = useRef<string | null>(null);
  // Breadcrumb stack for arrow-key graph traversal
  const navHistoryRef = useRef<string[]>([]);
  // Show keyboard hints briefly
  const [showKeys, setShowKeys] = useState(false);
  const keysTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Apply focus state (no layout rebuild) ──────────────────────────────────
  const applyFocusState = useCallback((storyId: string, deep = false) => {
    // Top 5 related only
    const topRelated = getTopRelated(storyId, allEdgesRef.current, MAX_RELATED);
    const connectedSet = new Set(topRelated);

    setNodes((prev) => prev.map((n) => ({
      ...n,
      data: {
        ...n.data,
        isFocused:  n.id === storyId,
        isOrbiting: connectedSet.has(n.id),
        isDimmed:   n.id !== storyId && !connectedSet.has(n.id),
        isOverview: false,
        isDeepView: deep && n.id === storyId,
      },
      draggable: false,
      zIndex: n.id === storyId ? 100 : connectedSet.has(n.id) ? 50 : 1,
    })));

    setEdges((prev) => prev.map((e) => {
      const connected = e.source === storyId || e.target === storyId;
      return {
        ...e,
        data: { ...e.data, isHighlighted: connected, isDimmed: !connected, isDotted: false },
        animated: connected, zIndex: connected ? 10 : 0,
      };
    }));

    // Camera movement
    const target = reactFlow.getNode(storyId);
    if (!target) return;

    if (deep) {
      // Deep: zoom close to this card
      reactFlow.setCenter(target.position.x + 96, target.position.y + 110, { zoom: DEEP_ZOOM, duration: 900 });
    } else {
      // Explore: fixed zoom so cards are always readable — never too small
      reactFlow.setCenter(target.position.x + 96, target.position.y + 110, { zoom: EXPLORE_ZOOM, duration: 950 });
    }
  }, [reactFlow]);

  // ── Reset to full overview ─────────────────────────────────────────────────
  const resetFocusState = useCallback(() => {
    setIsDeepView(false);
    setDeepViewList([]);
    setDeepViewIndex(0);
    deepViewParentRef.current = null;
    setNodes((prev) => prev.map((n) => ({
      ...n,
      data: { ...n.data, isFocused: false, isOrbiting: false, isDimmed: false, isOverview: true, isDeepView: false },
      draggable: true, zIndex: 0,
    })));
    setEdges((prev) => prev.map((e) => ({
      ...e,
      data: { ...e.data, isHighlighted: false, isDimmed: false, isDotted: false },
      animated: false, zIndex: 0,
    })));
    reactFlow.fitView({ padding: 0.14, duration: 900 });
  }, [reactFlow]);

  // ── Single click — explore ─────────────────────────────────────────────────
  const handleNodeClick = useCallback((storyId: string) => {
    setSelectedGenre(null);
    setIsDeepView(false);
    setDeepViewList([]);
    setDeepViewIndex(0);
    deepViewParentRef.current = null;

    setFocusedId((prev) => {
      if (prev === storyId) { setTimeout(resetFocusState, 0); return null; }
      setTimeout(() => applyFocusState(storyId, false), 0);
      return storyId;
    });
  }, [applyFocusState, resetFocusState]);

  // ── Double click — deep view + nav list ───────────────────────────────────
  const handleNodeDoubleClick = useCallback((storyId: string) => {
    setSelectedGenre(null);
    setIsDeepView(true);

    // Build navigation list: [focusedId, ...top5related]
    const related = getTopRelated(storyId, allEdgesRef.current, MAX_RELATED);
    const list = [storyId, ...related];
    setDeepViewList(list);
    setDeepViewIndex(0);
    deepViewParentRef.current = storyId;
    setFocusedId(storyId);

    // Apply focus state from the perspective of the original node
    setTimeout(() => applyFocusState(storyId, true), 0);
  }, [applyFocusState]);

  // ── Open story in deep view (click orbiting card while detail panel is open) ─
  const handleOpenStory = useCallback((storyId: string) => {
    setIsDeepView(true);
    setDeepViewList((prev) => {
      const idx = prev.indexOf(storyId);
      if (idx !== -1) {
        // Already in list — just jump to it
        setDeepViewIndex(idx);
        setFocusedId(storyId);
        const node = reactFlow.getNode(storyId);
        if (node) reactFlow.setCenter(node.position.x + 96, node.position.y + 110, { zoom: DEEP_ZOOM, duration: 700 });
        return prev;
      }
      // Not in list — append and navigate to it
      const next = [...prev, storyId];
      setDeepViewIndex(next.length - 1);
      setFocusedId(storyId);
      const node = reactFlow.getNode(storyId);
      if (node) reactFlow.setCenter(node.position.x + 96, node.position.y + 110, { zoom: DEEP_ZOOM, duration: 700 });
      return next;
    });
  }, [reactFlow]);

  // ── Deep view navigation ──────────────────────────────────────────────────
  const handleDeepPrev = useCallback(() => {
    const newIdx = Math.max(deepViewIndex - 1, 0);
    setDeepViewIndex(newIdx);
    const id = deepViewList[newIdx];
    setFocusedId(id);
    const node = reactFlow.getNode(id);
    if (node) reactFlow.setCenter(node.position.x + 96, node.position.y + 110, { zoom: DEEP_ZOOM, duration: 800 });
  }, [deepViewIndex, deepViewList, reactFlow]);

  const handleDeepNext = useCallback(() => {
    const newIdx = Math.min(deepViewIndex + 1, deepViewList.length - 1);
    setDeepViewIndex(newIdx);
    const id = deepViewList[newIdx];
    setFocusedId(id);
    const node = reactFlow.getNode(id);
    if (node) reactFlow.setCenter(node.position.x + 96, node.position.y + 110, { zoom: DEEP_ZOOM, duration: 800 });
  }, [deepViewIndex, deepViewList, reactFlow]);

  // Back from deep view → back to single-click explore mode of the parent
  const handleDeepBack = useCallback(() => {
    const parent = deepViewParentRef.current ?? deepViewList[0];
    setIsDeepView(false);
    setDeepViewList([]);
    setDeepViewIndex(0);
    if (parent) {
      setFocusedId(parent);
      setTimeout(() => applyFocusState(parent, false), 0);
    }
  }, [deepViewList, applyFocusState]);

  // ── Edge click → navigate to the other node ───────────────────────────────
  const handleEdgeClick = useCallback((_evt: React.MouseEvent, edge: Edge) => {
    const target = focusedId === edge.source ? edge.target
      : focusedId === edge.target ? edge.source
      : edge.target;
    handleNodeClick(target);
  }, [focusedId, handleNodeClick]);

  // ── Genre filter ───────────────────────────────────────────────────────────
  const applyGenreFilter = useCallback((genre: string) => {
    const genreIds = new Set(allStoriesRef.current.filter((s) => s.genre === genre).map((s) => s.id));
    setNodes((prev) => prev.map((n) => ({
      ...n,
      data: { ...n.data, isDimmed: !genreIds.has(n.id), isFocused: false, isOrbiting: false, isOverview: genreIds.has(n.id) },
      draggable: false,
    })));
    setEdges((prev) => prev.map((e) => {
      const si = genreIds.has(e.source); const ti = genreIds.has(e.target);
      return { ...e, data: { ...e.data, isDimmed: !si && !ti, isDotted: si !== ti, isHighlighted: si && ti }, animated: si && ti };
    }));
    const gNodes = allStoriesRef.current.filter((s) => s.genre === genre).map((s) => ({ id: s.id }));
    setTimeout(() => { if (gNodes.length) reactFlow.fitView({ nodes: gNodes, padding: 0.28, duration: 1100 }); }, 150);
  }, [reactFlow]);

  const handleGenreSelect = useCallback((genre: string | null) => {
    setFocusedId(null); setIsDeepView(false); setDeepViewList([]); setDeepViewIndex(0);
    deepViewParentRef.current = null; setSelectedGenre(genre);
    if (genre) {
      applyGenreFilter(genre);
    } else {
      setNodes((prev) => prev.map((n) => ({ ...n, data: { ...n.data, isDimmed: false, isFocused: false, isOrbiting: false, isOverview: true }, draggable: true })));
      setEdges((prev) => prev.map((e) => ({ ...e, data: { ...e.data, isDimmed: false, isDotted: false, isHighlighted: false }, animated: false })));
      setTimeout(() => reactFlow.fitView({ padding: 0.14, duration: 900 }), 100);
    }
  }, [applyGenreFilter, reactFlow]);

  const handleReset = useCallback(() => {
    setFocusedId(null); setSelectedGenre(null);
    resetFocusState();
  }, [resetFocusState]);

  const handleSearchSelect = useCallback((id: string) => {
    setSelectedGenre(null); setIsDeepView(false); setDeepViewList([]); setDeepViewIndex(0);
    deepViewParentRef.current = null; setFocusedId(id);
    setTimeout(() => applyFocusState(id, false), 50);
  }, [applyFocusState]);

  // ── Keyboard controls ──────────────────────────────────────────────────────
  // We need stable refs to callbacks to avoid stale closures in the effect
  const focusedIdRef       = useRef<string | null>(null);
  const isDeepViewRef      = useRef(false);
  const deepViewListRef    = useRef<string[]>([]);
  const deepViewIndexRef   = useRef(0);
  const selectedGenreRef   = useRef<string | null>(null);

  useEffect(() => { focusedIdRef.current     = focusedId;       }, [focusedId]);
  useEffect(() => { isDeepViewRef.current     = isDeepView;      }, [isDeepView]);
  useEffect(() => { deepViewListRef.current   = deepViewList;    }, [deepViewList]);
  useEffect(() => { deepViewIndexRef.current  = deepViewIndex;   }, [deepViewIndex]);
  useEffect(() => { selectedGenreRef.current  = selectedGenre;   }, [selectedGenre]);

  // Flash the key-hints panel briefly
  const flashKeys = useCallback(() => {
    setShowKeys(true);
    if (keysTimerRef.current) clearTimeout(keysTimerRef.current);
    keysTimerRef.current = setTimeout(() => setShowKeys(false), 2800);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Don't hijack typing in inputs
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement)?.isContentEditable
      ) return;

      const focused    = focusedIdRef.current;
      const deepView   = isDeepViewRef.current;
      const dvList     = deepViewListRef.current;
      const dvIndex    = deepViewIndexRef.current;
      const genre      = selectedGenreRef.current;

      switch (e.key) {
        // ── Escape / Backspace: step back ──────────────────────────────────────
        case 'Escape':
        case 'Backspace': {
          e.preventDefault();
          flashKeys();
          if (deepView) {
            // Back to explore mode of parent node
            const parent = deepViewParentRef.current ?? dvList[0];
            setIsDeepView(false); setDeepViewList([]); setDeepViewIndex(0);
            if (parent) { setFocusedId(parent); setTimeout(() => applyFocusState(parent, false), 0); }
          } else if (focused && navHistoryRef.current.length > 0) {
            // Pop back through breadcrumb trail
            const prev = navHistoryRef.current.pop()!;
            setFocusedId(prev);
            setTimeout(() => applyFocusState(prev, false), 0);
          } else if (focused || genre) {
            navHistoryRef.current = [];
            setFocusedId(null); setSelectedGenre(null);
            setTimeout(() => resetFocusState(), 0);
          }
          break;
        }

        // ── Arrow Right / L: navigate forward (next related / deep-next) ────────
        case 'ArrowRight':
        case 'l':
        case 'L': {
          e.preventDefault();
          flashKeys();
          if (deepView) {
            // Deep view: move to next story in list
            const newIdx = Math.min(dvIndex + 1, dvList.length - 1);
            if (newIdx !== dvIndex) {
              setDeepViewIndex(newIdx);
              const id = dvList[newIdx];
              setFocusedId(id);
              const node = reactFlow.getNode(id);
              if (node) reactFlow.setCenter(node.position.x + 96, node.position.y + 110, { zoom: DEEP_ZOOM, duration: 700 });
            }
          } else if (focused) {
            // Explore: traverse to top-1 related node (breadcrumb forward)
            const related = getTopRelated(focused, allEdgesRef.current, 1);
            if (related.length > 0) {
              navHistoryRef.current.push(focused);
              const next = related[0];
              setFocusedId(next);
              setTimeout(() => applyFocusState(next, false), 0);
            }
          }
          break;
        }

        // ── Arrow Left / H: navigate back (prev related / deep-prev) ────────────
        case 'ArrowLeft':
        case 'h':
        case 'H': {
          e.preventDefault();
          flashKeys();
          if (deepView) {
            const newIdx = Math.max(dvIndex - 1, 0);
            if (newIdx !== dvIndex) {
              setDeepViewIndex(newIdx);
              const id = dvList[newIdx];
              setFocusedId(id);
              const node = reactFlow.getNode(id);
              if (node) reactFlow.setCenter(node.position.x + 96, node.position.y + 110, { zoom: DEEP_ZOOM, duration: 700 });
            }
          } else if (focused && navHistoryRef.current.length > 0) {
            const prev = navHistoryRef.current.pop()!;
            setFocusedId(prev);
            setTimeout(() => applyFocusState(prev, false), 0);
          }
          break;
        }

        // ── Tab / Down: cycle through related nodes in explore mode ──────────────
        case 'Tab':
        case 'ArrowDown': {
          if (!focused || deepView) break;
          e.preventDefault();
          flashKeys();
          const related = getTopRelated(focused, allEdgesRef.current, MAX_RELATED);
          if (related.length < 2) break;
          // Cycle: push current to history, go to a related node not yet in history
          const visited = new Set(navHistoryRef.current);
          const nextUnvisited = related.find((id) => !visited.has(id));
          if (nextUnvisited) {
            navHistoryRef.current.push(focused);
            setFocusedId(nextUnvisited);
            setTimeout(() => applyFocusState(nextUnvisited, false), 0);
          }
          break;
        }

        // ── Enter / Space: enter deep view ───────────────────────────────────────
        case 'Enter':
        case ' ': {
          e.preventDefault();
          flashKeys();
          if (focused && !deepView) {
            // Build nav list and enter deep view
            const related = getTopRelated(focused, allEdgesRef.current, MAX_RELATED);
            const list = [focused, ...related];
            setDeepViewList(list); setDeepViewIndex(0);
            deepViewParentRef.current = focused;
            setIsDeepView(true); setFocusedId(focused);
            setTimeout(() => applyFocusState(focused, true), 0);
          }
          break;
        }

        // ── G: return to galaxy (full overview) ──────────────────────────────────
        case 'g':
        case 'G': {
          e.preventDefault();
          flashKeys();
          navHistoryRef.current = [];
          setFocusedId(null); setSelectedGenre(null);
          setTimeout(() => resetFocusState(), 0);
          break;
        }

        default:
          // Any other key: just flash hints
          if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.length === 1) flashKeys();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [applyFocusState, resetFocusState, reactFlow, flashKeys]);

  // ── Initial load ───────────────────────────────────────────────────────────
  const { data: initialGraph } = useQuery({
    queryKey: ['graph-initial'],
    queryFn: () => graphApi.getInitialGraph(70),
  });

  useEffect(() => {
    if (initialGraph && loading) {
      allStoriesRef.current = initialGraph.nodes;
      allEdgesRef.current   = initialGraph.edges;
      const { nodes: n, edges: ed } = buildOverviewLayout(
        initialGraph.nodes, initialGraph.edges, handleNodeClick, handleNodeDoubleClick, handleOpenStory,
      );
      setNodes(n); setEdges(ed); setLoading(false);
      setTimeout(() => reactFlow.fitView({ padding: 0.12, duration: 1000 }), 350);
    }
  }, [initialGraph, loading, handleNodeClick, handleNodeDoubleClick, handleOpenStory, reactFlow]);

  // ── Voice navigation: auto-focus genre after graph loads ───────────────────
  useEffect(() => {
    if (!loading && voiceGenre && voiceFocus) {
      setTimeout(() => handleGenreSelect(voiceGenre), 900);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  // ── Voice navigation: listen for repeat requests on same page ──────────────
  useEffect(() => {
    const handler = (e: Event) => {
      const genre = (e as CustomEvent<string>).detail;
      if (genre) handleGenreSelect(genre);
    };
    window.addEventListener('voice-navigate-genre', handler);
    return () => window.removeEventListener('voice-navigate-genre', handler);
  }, [handleGenreSelect]);

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ background: '#03030a' }}>
        <motion.div className="flex flex-col items-center gap-8"
          initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }}>
          <div className="relative w-40 h-40">
            {[0,1,2].map((i) => (
              <motion.div key={i} className="absolute rounded-full border"
                style={{ inset: i*14, borderColor: ['rgba(168,85,247,0.4)','rgba(34,211,238,0.35)','rgba(244,114,182,0.5)'][i] }}
                animate={{ rotate: i%2===0?360:-360 }} transition={{ duration: [20,13,8][i], repeat: Infinity, ease: 'linear' }} />
            ))}
            <div className="absolute inset-0 flex items-center justify-center text-5xl">🌌</div>
          </div>
          <div className="text-center space-y-3">
            <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 36, letterSpacing: '-1px', background: 'linear-gradient(135deg, #a855f7, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>StoryVerse</h2>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Mapping 70 stories…</p>
          </div>
          <div className="flex gap-2">
            {[0,1,2,3,4].map((i) => (
              <motion.div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: `hsl(${240+i*30},80%,65%)` }}
                animate={{ opacity: [0.2,1,0.2], scale: [0.8,1.2,0.8] }} transition={{ duration: 1.4, repeat: Infinity, delay: i*0.22 }} />
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  const focusedGenreCtx = selectedGenre ?? (focusedId ? (allStoriesRef.current.find((s) => s.id === focusedId)?.genre ?? null) : null);

  return (
    <div className="w-full h-full relative" style={{ background: '#03030a' }}>
      {/* Static ambient nebula */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0, background:
        `radial-gradient(ellipse 65% 50% at 20% 30%, rgba(124,58,237,0.05) 0%, transparent 65%),
         radial-gradient(ellipse 50% 40% at 80% 70%, rgba(6,182,212,0.04) 0%, transparent 60%),
         radial-gradient(ellipse 55% 45% at 55% 15%, rgba(236,72,153,0.03) 0%, transparent 60%)` }} />

      <ReactFlow
        nodes={nodes} edges={edges}
        onNodesChange={onNodesChange} onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes} edgeTypes={edgeTypes}
        onPaneClick={() => { if (focusedId || selectedGenre) handleReset(); }}
        onEdgeClick={handleEdgeClick}
        fitView fitViewOptions={{ padding: 0.14 }}
        minZoom={0.03} maxZoom={3}
        proOptions={{ hideAttribution: true }}
        elementsSelectable={false}
        nodesDraggable={!focusedId && !selectedGenre}
        zoomOnDoubleClick={false}
      >
        <DynamicBackground genre={focusedGenreCtx} />

        {/* Controls — bottom-left */}
        <Controls position="bottom-left" showInteractive={false}
          style={{ margin: 0, position: 'absolute', bottom: 24, left: 24 }} />

        {/* Keyboard hints — appears briefly when keys are used */}
        <Panel position="bottom-left" style={{ margin: 0, bottom: 80, left: 24, zIndex: 60 }}>
          <AnimatePresence>
            {showKeys && (
              <motion.div
                key="keyhints"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                style={{
                  background: 'rgba(4,4,14,0.97)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  borderRadius: 14,
                  padding: '10px 13px',
                  backdropFilter: 'blur(28px)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.7)',
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr',
                  gap: '5px 10px',
                  alignItems: 'center',
                }}
              >
                {[
                  ['→ / L',        'jump to top related'],
                  ['← / H',        'go back'],
                  ['Tab / ↓',      'cycle related nodes'],
                  ['Enter / Space', 'deep dive'],
                  ['Esc / ⌫',      'step back / exit'],
                  ['G',            'galaxy overview'],
                ].map(([key, desc]) => (
                  <div key={key} style={{ display: 'contents' }}>
                    <span style={{
                      fontSize: 9.5, fontWeight: 700, fontFamily: 'JetBrains Mono, monospace',
                      color: '#d4a518', background: 'rgba(212,165,24,0.12)',
                      padding: '2px 7px', borderRadius: 6, whiteSpace: 'nowrap',
                      border: '1px solid rgba(212,165,24,0.25)',
                    }}>
                      {key}
                    </span>
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.48)', fontWeight: 500 }}>
                      {desc}
                    </span>
                  </div>
                ))}

              </motion.div>
            )}
          </AnimatePresence>
        </Panel>

        {/* MiniMap — bottom-right, flush with RelatedPanel above it */}
        <MiniMap
          position="bottom-right"
          style={{ margin: 0, position: 'absolute', bottom: 24, right: 24 }}
          nodeColor={(n) => {
            const g = (n.data as unknown as StoryType)?.genre;
            return GENRE_CONFIG[g]?.color ?? '#7c3aed';
          }}
          maskColor="rgba(3,3,10,0.88)"
          zoomable pannable
        />

        {/* Top Navigation */}
        <Panel position="top-left" style={{ margin: 0, top: 0, left: 0, right: 0, width: '100%', zIndex: 50, pointerEvents: 'none' }}>
          <TopBar
            onSearchSelect={handleSearchSelect}
            nodeCount={allStoriesRef.current.length}
            edgeCount={allEdgesRef.current.length}
            selectedGenre={selectedGenre}
            onGenreSelect={handleGenreSelect}
            onResetView={handleReset}
            focusedId={focusedId}
            isExpanding={false}
          />
        </Panel>

        {/* Bottom center — hint / deep-view nav bar */}
        <Panel position="bottom-center" style={{ marginBottom: 28, zIndex: 50 }}>
          <AnimatePresence mode="wait">
            {isDeepView && deepViewList.length > 0 ? (
              <DeepViewBar
                key="deep-nav"
                deepViewList={deepViewList}
                deepViewIndex={deepViewIndex}
                onPrev={handleDeepPrev}
                onNext={handleDeepNext}
                onBack={handleDeepBack}
                allStories={allStoriesRef.current}
              />
            ) : focusedId ? (
              <motion.button key="focus-hint"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.4 }} onClick={handleReset}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 20px', borderRadius: 40, background: 'rgba(6,6,15,0.95)', border: '1px solid rgba(168,85,247,0.45)', boxShadow: '0 0 28px rgba(168,85,247,0.15)', backdropFilter: 'blur(28px)', cursor: 'pointer' }}
              >
                <motion.div style={{ width: 7, height: 7, borderRadius: '50%', background: '#a855f7' }} animate={{ opacity: [0.4,1,0.4] }} transition={{ duration: 2, repeat: Infinity }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: '#c084fc' }}>Focus Mode</span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>· click links or panel · double-tap to dive deeper · click here to exit</span>
              </motion.button>
            ) : selectedGenre ? (
              <motion.button key="genre-hint"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.4 }} onClick={handleReset}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 20px', borderRadius: 40, background: 'rgba(6,6,15,0.95)', border: `1px solid ${GENRE_CONFIG[selectedGenre]?.color ?? '#7c3aed'}55`, boxShadow: `0 0 24px ${GENRE_CONFIG[selectedGenre]?.color ?? '#7c3aed'}20`, backdropFilter: 'blur(28px)', cursor: 'pointer' }}
              >
                <span style={{ fontSize: 15 }}>{GENRE_CONFIG[selectedGenre]?.emoji}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: GENRE_CONFIG[selectedGenre]?.color }}>{selectedGenre} Universe</span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>· — same genre · - - cross-genre · click edges to navigate · click to exit</span>
              </motion.button>
            ) : (
              <motion.div key="overview-hint"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.4 }}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 20px', borderRadius: 40, background: 'rgba(6,6,15,0.88)', border: '1px solid rgba(255,255,255,0.09)', backdropFilter: 'blur(24px)' }}
              >
                <span style={{ color: '#d4a518', fontSize: 13 }}>✦</span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 500 }}>
                  <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 700 }}>Click</span> story to explore ·{' '}
                  <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 700 }}>Double-click</span> to deep dive ·{' '}
                  <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 700 }}>Click links</span> to traverse ·{' '}
                  <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 700 }}>Filter</span> by genre above
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </Panel>
      </ReactFlow>

      {/* Related nodes panel — absolute div positioned flush above minimap */}
      <AnimatePresence>
        {focusedId && !isDeepView && (
          <RelatedNodesPanel
            key={focusedId}
            focusedId={focusedId}
            allStories={allStoriesRef.current}
            allEdges={allEdgesRef.current}
            onSelect={handleNodeClick}
            deepViewIndex={deepViewIndex}
            deepViewList={deepViewList}
          />
        )}
      </AnimatePresence>

      {/* Story detail panel — only in deep view */}
      <AnimatePresence>
        {focusedId && isDeepView && (
          <StoryDetailPanel
            storyId={deepViewList[deepViewIndex] ?? focusedId}
            onClose={handleDeepBack}
            onExpand={() => {}}
            isExpanded={false}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function GraphCanvas({ voiceGenre, voiceFocus }: { voiceGenre?: string; voiceFocus?: boolean }) {
  return (
    <ReactFlowProvider>
      <GraphCanvasContent voiceGenre={voiceGenre} voiceFocus={voiceFocus} />
    </ReactFlowProvider>
  );
}
