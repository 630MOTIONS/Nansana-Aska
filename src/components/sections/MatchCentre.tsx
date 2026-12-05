import { CalendarDays, MapPin } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import TeamLogo from "@/components/ui/TeamLogo";
import TextLink from "@/components/ui/TextLink";
import {
  formatTime,
  formatLongDate,
  ordinal,
} from "@/lib/public/match-format";
import { outcomeFor, roundLabel } from "@/lib/public/match-meta";
import type { PublicMatch, PublicTeam } from "@/lib/public/match-meta";

const outcomeLabel = { win: "Win", draw: "Draw", loss: "Loss" } as const;

function MatchTeam({
  team,
  side,
  position,
}: {
  team: PublicTeam;
  side: "Home" | "Away";
  position?: number;
}) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <TeamLogo
        name={team.name}
        isClub={team.isOurs}
        logo={team.logo ?? undefined}
        size="lg"
      />
      <h3 className="text-card text-navy">{team.name}</h3>
      <Badge>{position ? `${side} • ${ordinal(position)} place` : side}</Badge>
    </div>
  );
}

type MatchCentreProps = {
  next: PublicMatch | null;
  // Our latest results, newest first.
  results: PublicMatch[];
  positions: Record<string, number>;
};

export default function MatchCentre({ next, results, positions }: MatchCentreProps) {
  // Nothing real to show yet, so the section is left out altogether.
  if (!next && results.length === 0) return null;

  return (
    <section
      aria-label="Fixtures and recent results"
      className="mx-auto w-full max-w-site px-4 py-16"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Match Centre"
          eyebrowIcon={
            <CalendarDays size={16} className="text-brand-orange" aria-hidden />
          }
          title="Fixtures & Recent Results"
        />
        <TextLink href="/matches">View full standings &amp; schedule</TextLink>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {next ? (
          <Card as="article" className="flex flex-col gap-6 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-surface-tint px-4 py-3">
              <Badge variant="orange">
                Next fixture &bull; {roundLabel(next)}
              </Badge>
              <p className="inline-flex items-center gap-2 text-sm text-ink-muted">
                <CalendarDays size={14} aria-hidden />
                {formatLongDate(next.kickoffAt)} &bull; {formatTime(next.kickoffAt)} EAT
              </p>
            </div>

            <div className="grid grow items-center gap-6 py-4 sm:grid-cols-[1fr_auto_1fr]">
              <MatchTeam
                team={next.home}
                side="Home"
                position={positions[next.home.slug]}
              />
              <div className="text-center">
                <p className="font-display text-3xl font-extrabold text-brand-blue">
                  VS
                </p>
                {next.venue && (
                  <p className="text-label uppercase text-ink-muted">{next.venue}</p>
                )}
              </div>
              <MatchTeam
                team={next.away}
                side="Away"
                position={positions[next.away.slug]}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-surface-tint px-4 py-3">
              <p className="inline-flex items-center gap-2 text-sm text-ink-muted">
                <MapPin size={16} className="text-brand-orange" aria-hidden />
                {next.venue ?? "Venue to be confirmed"} &bull; {next.competition.name}
              </p>
              <Button href={`/matches/${next.slug}`} variant="dark">
                Match details
              </Button>
            </div>
          </Card>
        ) : (
          <Card as="article" className="flex flex-col items-start justify-center gap-4 p-6 sm:p-8">
            <h3 className="text-card text-navy">No upcoming fixture yet</h3>
            <p className="text-ink-muted">
              The next fixture will appear here as soon as it is scheduled.
            </p>
            <Button href="/matches" variant="dark">
              See all matches
            </Button>
          </Card>
        )}

        <div className="flex flex-col gap-6">
          {results.map((result) => {
            const outcome = outcomeFor(result);
            const rows = [
              { team: result.home, score: result.score?.home ?? 0 },
              { team: result.away, score: result.score?.away ?? 0 },
            ];
            return (
              <Card key={result.slug} as="article" className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-label font-semibold uppercase tracking-wide text-ink-muted">
                    {result.competition.name} &bull; {roundLabel(result)}
                  </p>
                  <Badge variant={outcome === "win" ? "orange" : "tint"}>
                    {outcome ? `Full time (${outcomeLabel[outcome]})` : "Full time"}
                  </Badge>
                </div>

                <ul className="mt-4 space-y-3">
                  {rows.map((row) => (
                    <li
                      key={row.team.slug}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="flex items-center gap-3">
                        <TeamLogo
                          name={row.team.name}
                          isClub={row.team.isOurs}
                          logo={row.team.logo ?? undefined}
                          size="sm"
                        />
                        <span className="font-display text-xl font-extrabold uppercase text-navy">
                          {row.team.name}
                        </span>
                      </span>
                      <span
                        className={`font-display text-4xl font-extrabold ${
                          row.team.isOurs ? "text-navy" : "text-ink-muted"
                        }`}
                      >
                        {row.score}
                      </span>
                    </li>
                  ))}
                </ul>

                {result.venue && (
                  <p className="mt-3 text-right text-label text-ink-muted">
                    {result.venue}
                  </p>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
