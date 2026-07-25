'use client';

import { usePathname } from 'next/navigation';
import MiniPlayer from './MiniPlayer';

export default function MiniPlayerWrapper() {
  const pathname = usePathname();
  // Hide MiniPlayer on discover page — it has its own full-screen UI
  if (pathname === '/discover') return null;
  return <MiniPlayer />;
}
