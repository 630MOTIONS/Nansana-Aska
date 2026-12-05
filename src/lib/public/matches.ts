import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { publicGet, USE_SAMPLE_CONTENT } from "./api";
import { apiMedia } from "./media";
import type {
  MatchStatus,
  PublicMatch,
  PublicTeam,
  SquadId,
} from "./match-meta";

type ApiTeam = {
  slug: string;
  name: string;
  isOurs: boolean;
  logoUrl: string | null;
};

type ApiMatch = {
  slug: string;
  stage: string;
  matchday: number | null;
  kickoffAt: string;
  venue: string | null;
  status: MatchStatus;
  score: { home: number; away: number } | null;
  competition: { slug: string; name: string; season: string; squad: SquadId };
  home: ApiTeam;
  away: ApiTeam;
};

function toTeam(team: ApiTeam): PublicTeam {
  const src = apiMedia(team.logoUrl);
  return {
    slug: team.slug,
    name: team.name,
    isOurs: team.isOurs,
    logo: src ? { src, alt: "" } : null,
  };
}

function toMatch(row: ApiMatch): PublicMatch {
  return {
    slug: row.slug,
    stage: row.stage,
    matchday: row.matchday,
    kickoffAt: row.kickoffAt,
    venue: row.venue,
    status: row.status,
    score: row.score,
    competition: row.competition,
    home: toTeam(row.home),
    away: toTeam(row.away),
  };
}

export type MatchesData = {
  // Live and still-to-play matches, soonest first.
  upcoming: PublicMatch[];
  // Finished matches, newest first.
  results: PublicMatch[];
};

// The admin clears the "matches" tag whenever a match, result, team or logo
// changes, so changes show up straight away. The lifetime below is only the
// backstop. Nothing here is ever invented: with no API data, the lists are empty.
export async function getMatches(): Promise<MatchesData> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("matches");

  if (USE_SAMPLE_CONTENT) return { upcoming: [], results: [] };

  const [upcoming, results] = await Promise.all([
    publicGet<ApiMatch[]>("/matches?view=upcoming"),
    publicGet<ApiMatch[]>("/matches?view=results"),
  ]);
  return {
    upcoming: (upcoming ?? []).map(toMatch),
    results: (results ?? []).map(toMatch),
  };
}

export async function getMatch(slug: string): Promise<PublicMatch | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("matches");

  if (USE_SAMPLE_CONTENT) return null;

  const row = await publicGet<ApiMatch>(`/matches/${encodeURIComponent(slug)}`);
  return row ? toMatch(row) : null;
}
