import Link from "next/link";
import { ArrowLeft, Building2, CalendarDays } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import TeamLogo from "@/components/ui/TeamLogo";
import { formatLongDate, formatTime } from "@/lib/public/match-format";
import type { PublicMatch, PublicTeam } from "@/lib/public/match-meta";

function Side({ team }: { team: PublicTeam }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <TeamLogo
        name={team.name}
        isClub={team.isOurs}
        logo={team.logo ?? undefined}
        size="lg"
      />
      <h2 className="text-section text-navy">{team.name}</h2>
    </div>
  );
}

const statusLabel = {
  scheduled: "Scheduled",
  live: "Live",
  final: "Full time",
  postponed: "Postponed",
  cancelled: "Cancelled",
} as const;

export default function MatchDetail({ match }: { match: PublicMatch }) {
  const score = match.status === "final" ? match.score : null;

  return (
    <main id="main" className="bg-surface pb-16 pt-8">
      <div className="mx-auto w-full max-w-4xl px-4">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-label font-semibold uppercase tracking-wide text-ink-muted">
            <li>
              <Link href="/" className="hover:text-navy">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/matches" className="hover:text-navy">Matches</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-navy">
              {match.stage}: {match.home.name} vs {match.away.name}
            </li>
          </ol>
        </nav>

        <Card className="mt-6 p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant={score ? "tint" : "orange"}>
                {statusLabel[match.status]}
              </Badge>
              <h1 className="text-card text-navy">
                {match.competition.name} • {match.stage}
              </h1>
            </div>
            <p className="inline-flex items-center gap-2 text-sm text-ink-muted">
              <CalendarDays size={16} aria-hidden />
              {formatLongDate(match.kickoffAt)} • {formatTime(match.kickoffAt)} EAT
            </p>
          </div>

          <div className="mt-6 grid items-center gap-6 rounded-xl bg-surface-tint p-6 md:grid-cols-[1fr_auto_1fr]">
            <Side team={match.home} />
            <p className="text-center font-display text-hero font-extrabold text-brand-blue">
              {score ? (
                <>
                  {score.home}
                  <span className="px-2 text-ink-muted">:</span>
                  {score.away}
                </>
              ) : (
                "VS"
              )}
            </p>
            <Side team={match.away} />
          </div>

          <section aria-label="Venue" className="mt-6 rounded-xl bg-surface-tint p-5">
            <h2 className="inline-flex items-center gap-2 text-card text-navy">
              <Building2 size={20} aria-hidden /> Venue
            </h2>
            <p className="mt-2 text-ink-muted">
              {match.venue ?? "Venue to be confirmed"}
            </p>
          </section>

          <div className="mt-8 flex flex-wrap justify-between gap-3">
            <Button
              href="/matches"
              variant="light"
              icon={<ArrowLeft size={14} aria-hidden />}
              className="bg-surface-tint"
            >
              Back to all fixtures
            </Button>
            <Button href="/highlights" variant="dark">
              Watch previous highlights
            </Button>
          </div>
        </Card>
      </div>
    </main>
  );
}
