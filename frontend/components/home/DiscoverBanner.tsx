'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Map, Zap, GitBranch, Compass } from 'lucide-react';

export default function DiscoverBanner() {
  return (
    <section style={{ padding: '32px 48px' }}>
      <motion.div
        whileHover={{ scale: 1.01 }}
        style={{
          borderRadius: 28,
          background: 'linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(6,182,212,0.12) 50%, rgba(124,58,237,0.08) 100%)',
          border: '1px solid rgba(168,85,247,0.3)',
          padding: '40px 48px',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
      >
        {/* Background pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(168,85,247,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(6,182,212,0.08) 0%, transparent 50%)`,
        }} />

        {/* Animated nodes */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
            style={{
              position: 'absolute',
              width: 8 + i * 4, height: 8 + i * 4,
              borderRadius: '50%',
              background: i % 2 === 0 ? '#a855f7' : '#22d3ee',
              right: `${10 + i * 8}%`,
              top: `${20 + (i % 3) * 20}%`,
              boxShadow: `0 0 16px ${i % 2 === 0 ? '#a855f7' : '#22d3ee'}`,
              opacity: 0.5,
            }}
          />
        ))}

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 40 }}>
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '5px 14px', borderRadius: 20,
              background: 'rgba(168,85,247,0.2)', border: '1px solid rgba(168,85,247,0.4)',
              fontSize: 10, fontWeight: 800, color: '#c084fc',
              marginBottom: 16, letterSpacing: '0.1em',
            }}>
              🗺️ SIGNATURE FEATURE
            </div>
            <h2 style={{
              fontFamily: 'Outfit, sans-serif', fontSize: 32, fontWeight: 900,
              color: '#fff', letterSpacing: '-0.5px', marginBottom: 12,
            }}>
              Google Maps for Stories
            </h2>
            <p style={{
              fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, maxWidth: 500, marginBottom: 24,
            }}>
              Navigate a living story universe. Click any story to explore its connections, themes, and narrative siblings — with every link explained by AI.
            </p>
            <div style={{ display: 'flex', gap: 24, marginBottom: 28 }}>
              {[
                { icon: GitBranch, label: 'Story Graph', desc: 'Visual connections' },
                { icon: Zap, label: 'AI Explanations', desc: 'Every link reasoned' },
                { icon: Compass, label: 'Infinite Explore', desc: 'No dead ends' },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={16} color="#a855f7" />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.85)' }}>{label}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/discover" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(168,85,247,0.5)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '14px 28px', borderRadius: 16,
                  background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                  border: 'none', cursor: 'pointer',
                  fontFamily: 'Outfit, sans-serif', fontSize: 15, fontWeight: 800,
                  color: '#fff', boxShadow: '0 8px 32px rgba(124,58,237,0.4)',
                }}
              >
                <Map size={18} />
                Open Story Map
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
