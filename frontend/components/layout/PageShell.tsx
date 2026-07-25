'use client';

import { useStore } from '@/lib/store';
import { ReactNode } from 'react';

interface PageShellProps {
  children: ReactNode;
  className?: string;
}

export default function PageShell({ children, className }: PageShellProps) {
  const { playing } = useStore();

  return (
    <div
      className={className}
      style={{
        minHeight: '100vh',
        paddingTop: 64, // navbar height
        paddingBottom: playing ? 80 : 0, // mini-player height
        background: '#03030a',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {/* Ambient background glow */}
      <div style={{
        position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '80vw', height: '50vh', pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.12) 0%, transparent 65%)',
      }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}
