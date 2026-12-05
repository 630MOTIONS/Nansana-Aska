import type { Metadata } from "next";
import { cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import MatchDetail from "@/components/sections/matches/MatchDetail";
import { getMatch, getMatches } from "@/lib/public/matches";

// The folder is named [id] but the value is the match's address (its slug).
type Props = { params: Promise<{ id: string }> };

// Pages for the matches that exist at build time. Matches added later are built
// the first time someone opens them. Cache Components needs at least one entry
// here, so a placeholder is used when there are none (it shows "not found").
export async function generateStaticParams() {
  const { upcoming, results } = await getMatches();
  const all = [...upcoming, ...results];
  return all.length > 0
    ? all.map((match) => ({ id: match.slug }))
    : [{ id: "__none__" }];
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  "use cache";
  cacheTag("matches");

  const { id } = await props.params;
  const match = await getMatch(id);
  if (!match) return { title: "Match not found" };
  return { title: `${match.home.name} vs ${match.away.name}` };
}

export default async function MatchPage(props: Props) {
  const { id } = await props.params;
  const match = await getMatch(id);
  if (!match) notFound();
  return <MatchDetail match={match} />;
}
