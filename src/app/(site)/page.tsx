import { Suspense } from "react";
import GalleryHighlights from "@/components/sections/GalleryHighlights";
import Hero from "@/components/sections/Hero";
import JoinCta from "@/components/sections/JoinCta";
import MatchCentre from "@/components/sections/MatchCentre";
import News from "@/components/sections/News";
import Squads from "@/components/sections/Squads";
import StatsStrip from "@/components/sections/StatsStrip";
import { getHighlights } from "@/lib/public/highlights";
import { involvesUs, nextFixtureOf } from "@/lib/public/match-meta";
import { getMatches } from "@/lib/public/matches";
import { getPublishedArticles } from "@/lib/public/news";
import { getPlayers } from "@/lib/public/people";
import { getStandings } from "@/lib/public/standings";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Suspense fallback={<div className="-mt-20 min-h-40 lg:-mt-24" aria-hidden="true" />}>
        <HomeStats />
      </Suspense>
      <Suspense fallback={<div className="min-h-96" aria-hidden="true" />}>
        <HomeMatchCentre />
      </Suspense>
      <Suspense fallback={<div className="min-h-96 bg-surface-tint" aria-hidden="true" />}>
        <HomeSquads />
      </Suspense>
      <Suspense fallback={<div className="min-h-96" aria-hidden="true" />}>
        <LatestNews />
      </Suspense>
      <Suspense fallback={<div className="min-h-96 bg-navy-deep" aria-hidden="true" />}>
        <LatestVideos />
      </Suspense>
      <JoinCta />
    </main>
  );
}

// These read from the database, so they stream in behind their placeholders.
async function HomeStats() {
  const [players, { results }] = await Promise.all([getPlayers(), getMatches()]);
  return (
    <StatsStrip
      players={players.length}
      matchesPlayed={results.filter(involvesUs).length}
    />
  );
}

async function HomeMatchCentre() {
  const [{ upcoming, results }, standings] = await Promise.all([
    getMatches(),
    getStandings(),
  ]);

  const positions: Record<string, number> = {};
  for (const row of standings?.rows ?? []) positions[row.slug] = row.position;

  return (
    <MatchCentre
      next={nextFixtureOf(upcoming)}
      results={results.filter(involvesUs).slice(0, 2)}
      positions={positions}
    />
  );
}

async function HomeSquads() {
  const [players, standings] = await Promise.all([getPlayers(), getStandings()]);
  const ours = standings?.rows.find((row) => row.isOurs);
  const played = ours && ours.played > 0 ? ours : null;

  return (
    <Squads
      men={{
        players: players.filter((player) => player.squad === "men").length,
        goalsFor: played ? played.goalsFor : null,
        goalDifference: played ? played.goalDifference : null,
      }}
      women={{
        players: players.filter((player) => player.squad === "women").length,
        goalsFor: null,
        goalDifference: null,
      }}
    />
  );
}

async function LatestNews() {
  const articles = await getPublishedArticles();
  return <News articles={articles.slice(0, 3)} />;
}

async function LatestVideos() {
  const highlights = await getHighlights();
  return <GalleryHighlights videos={highlights.videos.slice(0, 3)} />;
}
