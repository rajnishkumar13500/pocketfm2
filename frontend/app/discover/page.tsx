'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

// Import GraphCanvas dynamically to avoid SSR issues with React Flow
const GraphCanvas = dynamic(() => import('@/components/graph/GraphCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center" style={{ background: '#07070f' }}>
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-spin" style={{ animationDuration: '3s' }} />
          <div className="absolute inset-3 rounded-full bg-purple-500/20 animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center text-2xl">🗺️</div>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>Loading StoryVerse Map...</p>
      </div>
    </div>
  ),
});

export default function DiscoverPage() {
  return (
    <main style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: '#07070f', position: 'relative' }}>
      {/* Back to home button */}
      <div style={{ position: 'absolute', top: 14, right: 20, zIndex: 9999 }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 14px', borderRadius: 14,
              background: 'rgba(4,4,14,0.92)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(20px)',
              color: 'rgba(255,255,255,0.55)',
              fontSize: 11, fontWeight: 600, cursor: 'pointer',
            }}
          >
            <ArrowLeft size={12} />
            <span>Back to Home</span>
          </motion.div>
        </Link>
      </div>
      <GraphCanvas />
    </main>
  );
}
