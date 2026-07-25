'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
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

function DiscoverContent() {
  const searchParams = useSearchParams();
  const voiceGenre   = searchParams.get('genre') || undefined;
  const voiceFocus   = searchParams.get('focus') === 'true';

  return (
    <main style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: '#07070f', position: 'relative' }}>


      {/* Voice navigation toast */}
      {voiceGenre && voiceFocus && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ delay: 0.5 }}
          style={{
            position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%)',
            zIndex: 9999, padding: '8px 18px', borderRadius: 20,
            background: 'rgba(8,5,20,0.95)',
            border: '1px solid rgba(124,58,237,0.4)',
            backdropFilter: 'blur(20px)',
            color: 'rgba(255,255,255,0.75)',
            fontSize: 12, fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: 8,
            boxShadow: '0 8px 32px rgba(124,58,237,0.2)',
          }}
        >
          <span>🎙️</span>
          <span>Navigated to <strong style={{ color: '#a855f7' }}>{voiceGenre}</strong> stories</span>
        </motion.div>
      )}

      <GraphCanvas voiceGenre={voiceGenre} voiceFocus={voiceFocus} />
    </main>
  );
}

export default function DiscoverPage() {
  return (
    <Suspense fallback={
      <div style={{ width: '100vw', height: '100vh', background: '#07070f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>Loading map...</p>
      </div>
    }>
      <DiscoverContent />
    </Suspense>
  );
}
