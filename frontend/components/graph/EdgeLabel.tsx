'use client';

import { EdgeLabelRenderer, EdgeProps, getBezierPath, BaseEdge } from '@xyflow/react';
import { useState } from 'react';
import { EDGE_COLORS, EDGE_LABELS } from '@/lib/api';

interface EdgeData {
  type:          string;
  score?:        number;
  reason?:       string;
  isHighlighted?: boolean;
  isDimmed?:      boolean;
  isDotted?:      boolean;
}

export default function AnimatedEdge({
  id, sourceX, sourceY, targetX, targetY,
  sourcePosition, targetPosition, data,
}: EdgeProps & { data: EdgeData }) {
  const [hovered, setHovered] = useState(false);

  const edgeType    = data?.type || 'SIMILAR_TO';
  const baseColor   = EDGE_COLORS[edgeType] || '#7c3aed';
  const label       = EDGE_LABELS[edgeType] || edgeType;
  const isHighlight = !!data?.isHighlighted;
  const isDimmed    = !!data?.isDimmed;
  const isDotted    = !!data?.isDotted;

  // In global overview (no focus, no filter) all three flags are false → golden amber
  const isGlobalOverview = !isHighlight && !isDimmed && !isDotted;
  const color = isGlobalOverview ? '#c9952a' : baseColor;

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX, sourceY, sourcePosition,
    targetX, targetY, targetPosition,
    curvature: 0.28,
  });

  // ── Visual weights ──────────────────────────────────────────────────────────
  const strokeOpacity = isDimmed
    ? 0.04
    : isHighlight
    ? 0.88
    : isDotted
    ? 0.35
    : isGlobalOverview
    ? (hovered ? 0.75 : 0.42)   // ← golden overview edges: clearly visible
    : hovered
    ? 0.75
    : 0.32;

  const strokeWidth = isDimmed
    ? 0.8
    : isHighlight
    ? 2.4
    : isDotted
    ? 1.4
    : isGlobalOverview
    ? (hovered ? 2.0 : 1.5)     // ← slightly thicker in overview
    : hovered
    ? 2.0
    : 1.3;

  const dashArray = isDimmed
    ? '2 20'
    : isHighlight
    ? 'none'
    : isDotted
    ? '7 10'
    : isGlobalOverview
    ? '3 9'                      // ← light dash pattern, amber
    : '2 10';

  const shouldGlow = isHighlight || hovered;

  return (
    <>
      {/* Glow halo */}
      {shouldGlow && (
        <path d={edgePath} stroke={color} strokeWidth={strokeWidth + 10} strokeOpacity={0.1}
          fill="none" style={{ filter: `blur(10px)`, pointerEvents: 'none' }} />
      )}

      {/* Main edge */}
      <BaseEdge id={id} path={edgePath} style={{
        stroke: color, strokeWidth, strokeOpacity, strokeDasharray: dashArray,
        filter: shouldGlow ? `drop-shadow(0 0 6px ${color})` : 'none',
        transition: 'stroke-opacity 0.45s ease, stroke-width 0.45s ease, filter 0.45s ease',
      }} />

      {/* Label + tooltip — only when not dimmed */}
      {!isDimmed && (
        <EdgeLabelRenderer>
          <div
            className="nodrag nopan"
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
              position: 'absolute', zIndex: 9999, pointerEvents: 'all',
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {/* Relation pill — shown when highlighted or hovered */}
            {(isHighlight || hovered) && (
              <div style={{
                position: 'relative', display: 'inline-flex', alignItems: 'center',
                padding: '3px 10px', borderRadius: 20, fontSize: 8.5, fontWeight: 800,
                letterSpacing: '0.1em', textTransform: 'uppercase', whiteSpace: 'nowrap',
                color, background: `${hexRgb(color, 0.2)}`, border: `1px solid ${color}`,
                backdropFilter: 'blur(14px)', boxShadow: `0 0 16px ${color}55`, cursor: 'default',
                transition: 'all 0.25s ease',
              }}>
                {label}
              </div>
            )}

            {/* Hover tooltip — always above pill */}
            {hovered && data?.reason && (
              <div style={{
                position: 'absolute', bottom: '100%', left: '50%',
                transform: 'translateX(-50%)', marginBottom: 10,
                background: 'rgba(4,4,14,0.98)',
                border: `1px solid ${color}50`, borderRadius: 14,
                padding: '9px 14px', fontSize: 11, lineHeight: 1.55,
                color: 'rgba(255,255,255,0.82)', maxWidth: 240, whiteSpace: 'normal',
                textAlign: 'center',
                boxShadow: `0 16px 48px rgba(0,0,0,0.85), 0 0 20px ${color}30`,
                backdropFilter: 'blur(28px)', pointerEvents: 'none', zIndex: 99999,
              }}>
                {data.reason}
                {data.score != null && (
                  <div style={{ marginTop: 6, fontSize: 9, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace', color, letterSpacing: '0.08em' }}>
                    {Math.round(data.score * 100)}% similarity
                  </div>
                )}
              </div>
            )}

            {/* 12px invisible hover zone */}
            <div style={{ position: 'absolute', inset: -12 }} />
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

function hexRgb(hex: string, alpha: number): string {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!m) return `rgba(124,58,237,${alpha})`;
  return `rgba(${parseInt(m[1],16)},${parseInt(m[2],16)},${parseInt(m[3],16)},${alpha})`;
}
