'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, BookOpen, Library, Map, User, Bell, Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '/',         label: 'Home',     icon: Home },
  { href: '/browse',   label: 'Browse',   icon: BookOpen },
  { href: '/library',  label: 'Library',  icon: Library },
  { href: '/discover', label: 'Discover', icon: Map, highlight: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: 64,
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          background: 'rgba(3, 3, 10, 0.88)',
          backdropFilter: 'blur(28px)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <motion.div
            whileHover={{ scale: 1.06 }}
            style={{ display: 'flex', alignItems: 'center', gap: 10 }}
          >
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 20px rgba(124,58,237,0.4)',
              overflow: 'hidden'
            }}>
              <img src="/logo.png" alt="StoryVerse Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <span style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 19,
              background: 'linear-gradient(135deg, #a855f7, #22d3ee)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.5px',
            }}>StoryVerse</span>
          </motion.div>
        </Link>

        {/* Desktop Nav Links */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: 4, alignItems: 'center' }}
          className="hidden-mobile">
          {NAV_LINKS.map(({ href, label, icon: Icon, highlight }) => {
            const isActive = pathname === href;
            return (
              <Link key={href} href={href} style={{ textDecoration: 'none' }}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 7,
                    padding: '7px 16px', borderRadius: 12,
                    fontSize: 13, fontWeight: 600,
                    cursor: 'pointer',
                    position: 'relative',
                    background: isActive
                      ? highlight ? 'rgba(168,85,247,0.18)' : 'rgba(255,255,255,0.06)'
                      : 'transparent',
                    color: isActive
                      ? highlight ? '#a855f7' : 'rgba(255,255,255,0.9)'
                      : 'rgba(255,255,255,0.5)',
                    border: isActive && highlight ? '1px solid rgba(168,85,247,0.4)' : '1px solid transparent',
                    transition: 'all 0.2s',
                  }}
                >
                  <Icon size={14} />
                  <span>{label}</span>
                  {highlight && (
                    <span style={{
                      fontSize: 9, fontWeight: 700, padding: '1px 5px',
                      borderRadius: 4, background: 'rgba(168,85,247,0.3)',
                      color: '#c084fc', marginLeft: 2,
                    }}>MAP</span>
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      style={{
                        position: 'absolute', bottom: -2, left: 12, right: 12,
                        height: 2, borderRadius: 1,
                        background: highlight ? 'linear-gradient(90deg, #a855f7, #22d3ee)' : 'rgba(255,255,255,0.4)',
                      }}
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 'auto' }}>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'rgba(255,255,255,0.5)', position: 'relative',
            }}
          >
            <Bell size={15} />
            <span style={{
              position: 'absolute', top: 6, right: 6, width: 7, height: 7,
              borderRadius: '50%', background: '#a855f7',
              boxShadow: '0 0 6px rgba(168,85,247,0.8)',
            }} />
          </motion.button>

          <Link href="/profile" style={{ textDecoration: 'none' }}>
            <motion.div
              whileHover={{ scale: 1.08 }}
              style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', fontSize: 15, fontWeight: 700, color: '#fff',
                boxShadow: '0 0 16px rgba(124,58,237,0.35)',
              }}
            >
              R
            </motion.div>
          </Link>

          {/* Mobile hamburger */}
          <motion.button
            className="show-mobile"
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileOpen((v) => !v)}
            style={{
              width: 36, height: 36, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.04)', display: 'none',
              alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.7)',
            }}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            style={{
              position: 'fixed', top: 64, left: 0, right: 0, zIndex: 999,
              background: 'rgba(3,3,10,0.97)', borderBottom: '1px solid rgba(255,255,255,0.07)',
              padding: '16px 24px', backdropFilter: 'blur(28px)',
              display: 'flex', flexDirection: 'column', gap: 4,
            }}
          >
            {NAV_LINKS.map(({ href, label, icon: Icon, highlight }) => (
              <Link key={href} href={href} style={{ textDecoration: 'none' }}
                onClick={() => setMobileOpen(false)}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
                  borderRadius: 12, color: highlight ? '#a855f7' : 'rgba(255,255,255,0.7)',
                  fontSize: 15, fontWeight: 600,
                }}>
                  <Icon size={18} />
                  {label}
                  {highlight && <span style={{ fontSize: 10, background: 'rgba(168,85,247,0.2)', padding: '2px 6px', borderRadius: 4, color: '#c084fc' }}>MAP</span>}
                </div>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </>
  );
}
