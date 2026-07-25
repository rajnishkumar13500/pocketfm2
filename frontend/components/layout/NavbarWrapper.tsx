'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';

export default function NavbarWrapper() {
  const pathname = usePathname();
  // Hide navbar on discover page — it has its own full-screen TopBar
  if (pathname === '/discover') return null;
  return <Navbar />;
}
