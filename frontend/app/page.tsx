'use client';

import { useQuery } from '@tanstack/react-query';
import { graphApi, GENRE_CONFIG, MOCK_STORIES } from '@/lib/api';
import PageShell from '@/components/layout/PageShell';
import HeroSection from '@/components/home/HeroSection';
import GenreRow from '@/components/home/GenreRow';
import TrendingSection from '@/components/home/TrendingSection';
import DiscoverBanner from '@/components/home/DiscoverBanner';

const GENRES = ['Thriller', 'Romance', 'Fantasy', 'Mystery', 'Drama', 'Horror'] as const;

export default function HomePage() {
  const { data: featured } = useQuery({
    queryKey: ['featured'],
    queryFn: () => graphApi.getFeaturedStories(),
    staleTime: 60_000,
  });

  const { data: trending } = useQuery({
    queryKey: ['trending'],
    queryFn: () => graphApi.getTrendingStories(),
    staleTime: 60_000,
  });

  const allStories = featured?.length ? featured : MOCK_STORIES;
  const trendingStories = trending?.length ? trending : MOCK_STORIES.slice(0, 10).sort((a, b) => b.rating - a.rating);

  const heroStory = allStories[0] || null;

  // Group stories by genre using fetched + mock data
  const byGenre = (genre: string) => {
    const fromFetched = allStories.filter((s) => s.genre === genre);
    const fromMock = MOCK_STORIES.filter((s) => s.genre === genre);
    const combined = [...fromFetched, ...fromMock.filter((m) => !fromFetched.find((f) => f.id === m.id))];
    return combined.slice(0, 10);
  };

  return (
    <PageShell>
      <HeroSection featured={heroStory} />

      {/* New Releases */}
      <GenreRow
        title="New Releases"
        subtitle="Fresh stories added this week"
        stories={allStories.slice(0, 10)}
        accentColor="#22d3ee"
        emoji="🆕"
        cardVariant="large"
      />

      {/* Discover Banner */}
      <DiscoverBanner />

      {/* Trending */}
      <TrendingSection stories={trendingStories} />

      {/* Genre rows */}
      {GENRES.map((genre) => {
        const cfg = GENRE_CONFIG[genre];
        const stories = byGenre(genre);
        if (!stories.length) return null;
        return (
          <GenreRow
            key={genre}
            title={`${genre} Stories`}
            subtitle={`Explore ${genre.toLowerCase()} stories from the graph`}
            stories={stories}
            accentColor={cfg.color}
            emoji={cfg.emoji}
            browseLink={`/browse?genre=${genre}`}
          />
        );
      })}

      {/* Bottom spacer */}
      <div style={{ height: 60 }} />
    </PageShell>
  );
}
