"use client";

import { useState } from "react";
import { CalendarDays, ClipboardList, Search } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { formatDateOnly, formatShortDate } from "@/lib/public/match-format";
import { squadLabels } from "@/lib/public/match-meta";
import type { PublicMatch, SquadId } from "@/lib/public/match-meta";
import FeaturedFixture from "./FeaturedFixture";
import ResultCard from "./ResultCard";
import UpcomingCard from "./UpcomingCard";

type SquadFilter = SquadId | "all";

const squadTabs: { id: SquadFilter; label: string }[] = [
  { id: "all", label: "All matches" },
  { id: "men", label: squadLabels.men },
  { id: "women", label: squadLabels.women },
];

const selectClass = "rounded-md bg-surface-tint px-3 py-2 text-sm text-ink";

function EmptyNote({ children }: { children: string }) {
  return (
    <p className="rounded-xl bg-white p-10 text-center text-ink-muted shadow-card">
      {children}
    </p>
  );
}

type MatchesExplorerProps = {
  // Soonest first.
  upcoming: PublicMatch[];
  // Newest first.
  results: PublicMatch[];
  positions: Record<string, number>;
};

export default function MatchesExplorer({
  upcoming: allUpcoming,
  results: allResults,
  positions,
}: MatchesExplorerProps) {
  const [squad, setSquad] = useState<SquadFilter>("all");
  const [competition, setCompetition] = useState("all");
  const [venue, setVenue] = useState("all");
  const [query, setQuery] = useState("");

  const all = [...allUpcoming, ...allResults];

  if (all.length === 0) {
    return (
      <section
        id="upcoming"
        aria-label="Fixtures and results"
        className="bg-surface py-16"
      >
        <div className="mx-auto w-full max-w-site px-4">
          <EmptyNote>
            Fixtures and results will appear here as soon as they are published.
          </EmptyNote>
        </div>
      </section>
    );
  }

  const competitions = Array.from(
    new Map(
      all.map((match) => [
        match.competition.slug,
        `${match.competition.name} (${match.competition.season})`,
      ]),
    ),
  );
  const venues = Array.from(
    new Set(all.flatMap((match) => (match.venue ? [match.venue] : []))),
  ).sort();

  const countFor = (id: SquadFilter) =>
    id === "all"
      ? all.length
      : all.filter((match) => match.competition.squad === id).length;

  const needle = query.trim().toLowerCase();
  const passes = (match: PublicMatch) =>
    (squad === "all" || match.competition.squad === squad) &&
    (competition === "all" || match.competition.slug === competition) &&
    (venue === "all" || match.venue === venue) &&
    (needle === "" ||
      [
        match.home.name,
        match.away.name,
        formatShortDate(match.kickoffAt),
        formatDateOnly(match.kickoffAt),
      ].some((text) => text.toLowerCase().includes(needle)));

  const upcoming = allUpcoming.filter(passes);
  const results = allResults.filter(passes);
  const featured = upcoming[0];
  const rest = upcoming.slice(1);

  return (
    <section aria-label="Fixtures and results">
      <div className="bg-white py-6">
        <div className="mx-auto flex w-full max-w-site flex-col gap-4 px-4 lg:flex-row lg:items-center">
          <div
            role="group"
            aria-label="Filter by squad"
            className="inline-flex flex-wrap gap-1 self-start rounded-lg bg-surface-tint p-1"
          >
            {squadTabs.map((tab) => {
              const active = squad === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSquad(tab.id)}
                  className={`rounded-md px-4 py-2 text-label font-bold uppercase tracking-wide transition-colors ${
                    active
                      ? "bg-brand-blue text-white"
                      : "text-navy hover:bg-surface-strong"
                  }`}
                >
                  {tab.label} ({countFor(tab.id)})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 lg:ml-auto">
            <div>
              <label htmlFor="match-competition" className="sr-only">
                Competition
              </label>
              <select
                id="match-competition"
                value={competition}
                onChange={(event) => setCompetition(event.target.value)}
                className={selectClass}
              >
                <option value="all">All competitions</option>
                {competitions.map(([slug, label]) => (
                  <option key={slug} value={slug}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="match-venue" className="sr-only">
                Venue
              </label>
              <select
                id="match-venue"
                value={venue}
                onChange={(event) => setVenue(event.target.value)}
                className={selectClass}
              >
                <option value="all">All venues</option>
                {venues.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div className="relative">
              <label htmlFor="match-search" className="sr-only">
                Filter by opponent or date
              </label>
              <Search
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
                aria-hidden
              />
              <input
                id="match-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Filter by opponent or date..."
                className="w-full rounded-md bg-surface-tint py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted sm:w-60"
              />
            </div>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {upcoming.length + results.length} matches shown
        </p>
      </div>

      <div id="upcoming" className="scroll-mt-8">
        <div className="bg-surface py-10">
          <div className="mx-auto w-full max-w-site px-4">
            {featured ? (
              <FeaturedFixture match={featured} positions={positions} />
            ) : (
              <EmptyNote>
                {allUpcoming.length === 0
                  ? "No upcoming fixtures have been published yet."
                  : "No upcoming fixtures match your filters."}
              </EmptyNote>
            )}
          </div>
        </div>

        {rest.length > 0 && (
          <div className="bg-surface-tint py-14">
            <div className="mx-auto w-full max-w-site px-4">
              <SectionHeading
                eyebrow="Scheduled competitions"
                eyebrowTone="gold"
                eyebrowIcon={<CalendarDays size={14} aria-hidden />}
                title="Upcoming fixtures"
                description="Plan ahead and find kick-off details for scheduled league and cup clashes."
              />
              <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((match) => (
                  <li key={match.slug}>
                    <UpcomingCard match={match} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div id="results" className="scroll-mt-8 bg-surface py-14">
        <div className="mx-auto w-full max-w-site px-4">
          <SectionHeading
            eyebrow="Score registry"
            eyebrowTone="gold"
            eyebrowIcon={<ClipboardList size={14} aria-hidden />}
            title="Previous results"
            description="Review completed matches and final scorelines for our senior squads."
          />
          {results.length > 0 ? (
            <ul className="mt-8 grid gap-6 lg:grid-cols-2">
              {results.map((match) => (
                <li key={match.slug}>
                  <ResultCard match={match} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8">
              <EmptyNote>
                {allResults.length === 0
                  ? "No results have been published yet."
                  : "No results match your filters."}
              </EmptyNote>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
