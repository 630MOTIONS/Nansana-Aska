import type { ClubLogo } from "@/lib/clubs";

export type SquadId = "men" | "women";
export type MatchStatus =
  | "scheduled"
  | "live"
  | "final"
  | "postponed"
  | "cancelled";

export type PublicTeam = {
  slug: string;
  name: string;
  // One of Nansana ASKA's own teams (shows the club crest).
  isOurs: boolean;
  logo: ClubLogo | null;
};

// A fixture or result as the public pages use it.
export type PublicMatch = {
  slug: string;
  stage: string;
  matchday: number | null;
  // UTC. Use the formatters in match-format.ts to show it in Uganda time.
  kickoffAt: string;
  venue: string | null;
  status: MatchStatus;
  score: { home: number; away: number } | null;
  competition: { slug: string; name: string; season: string; squad: SquadId };
  home: PublicTeam;
  away: PublicTeam;
};

export const squadLabels: Record<SquadId, string> = {
  men: "Men’s senior team",
  women: "Women’s senior team",
};
export const squadShort: Record<SquadId, string> = {
  men: "Men’s",
  women: "Women’s",
};

export function involvesUs(match: PublicMatch): boolean {
  return match.home.isOurs || match.away.isOurs;
}

export function ourSide(match: PublicMatch): "home" | "away" | "neutral" {
  if (match.home.isOurs) return "home";
  if (match.away.isOurs) return "away";
  return "neutral";
}

// The other side, when exactly one of the two teams is ours.
export function opponentOf(match: PublicMatch): PublicTeam | null {
  if (match.home.isOurs && !match.away.isOurs) return match.away;
  if (match.away.isOurs && !match.home.isOurs) return match.home;
  return null;
}

// `upcoming` is ordered soonest first.
export function nextFixtureOf(upcoming: PublicMatch[]): PublicMatch | null {
  return upcoming.find(involvesUs) ?? null;
}

// "Matchday 14" when the matchday is known, otherwise the stage name.
export function roundLabel(match: PublicMatch): string {
  return match.matchday ? `Matchday ${match.matchday}` : match.stage;
}

export function outcomeFor(match: PublicMatch): "win" | "draw" | "loss" | null {
  if (!match.score) return null;
  const side = ourSide(match);
  if (side === "neutral") return null;
  const ours = side === "home" ? match.score.home : match.score.away;
  const theirs = side === "home" ? match.score.away : match.score.home;
  return ours > theirs ? "win" : ours < theirs ? "loss" : "draw";
}
