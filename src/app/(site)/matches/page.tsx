import type { Metadata } from "next";
import { Suspense } from "react";
import MatchesCta from "@/components/sections/matches/MatchesCta";
import MatchesExplore from "@/components/sections/matches/MatchesExplore";
import MatchesExplorer from "@/components/sections/matches/MatchesExplorer";
import MatchesHero from "@/components/sections/matches/MatchesHero";
import Standings from "@/components/sections/matches/Standings";
import { nextFixtureOf } from "@/lib/public/match-meta";
import { getMatches } from "@/lib/public/matches";
import { getStandings } from "@/lib/public/standings";

export const metadata: Metadata = {
  title: "Matches",
  description:
    "Fixtures, results and standings for Nansana ASKA Futsal Club in the Uganda Futsal Super League.",
};

export default function MatchesPage() {
  return (
    <main id="main">
      <Suspense
        fallback={<div className="min-h-screen bg-navy" aria-hidden="true" />}
      >
        <MatchesContent />
      </Suspense>
    </main>
  );
}

// Reads fixtures, results and the table from the database, so it streams in
// behind the placeholder above.
async function MatchesContent() {
  const [{ upcoming, results }, standings] = await Promise.all([
    getMatches(),
    getStandings(),
  ]);

  const positions: Record<string, number> = {};
  for (const row of standings?.rows ?? []) positions[row.slug] = row.position;

  return (
    <>
      <MatchesHero next={nextFixtureOf(upcoming)} />
      <MatchesExplorer upcoming={upcoming} results={results} positions={positions} />
      <Standings data={standings} />
      <MatchesExplore />
      <MatchesCta />
    </>
  );
}
