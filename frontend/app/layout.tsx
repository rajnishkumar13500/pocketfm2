import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { StoreProvider } from '@/lib/store';
import NavbarWrapper from '@/components/layout/NavbarWrapper';
import MiniPlayerWrapper from '@/components/layout/MiniPlayerWrapper';
import VoiceAssistantWrapper from '@/components/voice/VoiceAssistantWrapper';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'StoryVerse AI — Google Maps for Stories',
  description: 'Explore thousands of stories through an AI-powered knowledge graph. Discover connections, follow emotional journeys, and let AI guide your next listen.',
  keywords: ['Pocket FM', 'stories', 'audio stories', 'AI recommendations', 'story discovery'],
  openGraph: {
    title: 'StoryVerse AI',
    description: 'Google Maps for Stories — powered by AI',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} style={{ height: '100%' }}>
      <body style={{ background: '#03030a' }}>
        <QueryProvider>
          <StoreProvider>
            <NavbarWrapper />
            {children}
            <MiniPlayerWrapper />
            {/* Global floating voice assistant — available on every page */}
            <VoiceAssistantWrapper />
          </StoreProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
