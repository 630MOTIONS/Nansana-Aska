import { MapPin } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import TeamLogo from "@/components/ui/TeamLogo";
import TextLink from "@/components/ui/TextLink";
import { formatDateOnly } from "@/lib/public/match-format";
import { squadShort } from "@/lib/public/match-meta";
import type { PublicMatch } from "@/lib/public/match-meta";

export default function ResultCard({ match }: { match: PublicMatch }) {
  const homeScore = match.score?.home ?? 0;
  const awayScore = match.score?.away ?? 0;
  const clubIsHome = match.home.isOurs;
  const homeWon = homeScore > awayScore;
  const awayWon = awayScore > homeScore;

  return (
    <Card as="article" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-label font-semibold uppercase tracking-wide text-ink-muted">
          {squadShort[match.competition.squad]} {match.competition.name} •{" "}
          {match.stage} • {formatDateOnly(match.kickoffAt)}
        </p>
        <Badge>Full time</Badge>
      </div>

      <div
        className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-lg bg-surface-tint px-4 py-3"
        role="group"
        aria-label={`${match.home.name} ${homeScore}, ${match.away.name} ${awayScore}`}
      >
        <div className="flex items-center gap-3">
          <TeamLogo
            name={match.home.name}
            isClub={match.home.isOurs}
            logo={match.home.logo ?? undefined}
            size="md"
          />
          <div>
            <p className="font-display text-card font-extrabold uppercase text-navy">
              {match.home.name}
            </p>
            {homeWon && (
              <p className="text-label font-bold uppercase tracking-wide text-gold-deep">
                Winner
              </p>
            )}
          </div>
        </div>
        <p className="font-display text-4xl font-extrabold">
          <span className={clubIsHome ? "text-navy" : "text-ink-muted"}>
            {homeScore}
          </span>
          <span className="px-1 text-ink-muted">:</span>
          <span className={clubIsHome ? "text-ink-muted" : "text-navy"}>
            {awayScore}
          </span>
        </p>
        <div className="flex items-center justify-end gap-3 text-right">
          <div>
            <p className="font-display text-card font-extrabold uppercase text-navy">
              {match.away.name}
            </p>
            {awayWon && (
              <p className="text-label font-bold uppercase tracking-wide text-gold-deep">
                Winner
              </p>
            )}
          </div>
          <TeamLogo
            name={match.away.name}
            isClub={match.away.isOurs}
            logo={match.away.logo ?? undefined}
            size="md"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-2 text-sm text-ink-muted">
          <MapPin size={14} aria-hidden />
          {match.venue ?? "Venue not recorded"}
        </p>
        <TextLink href="/highlights" className="text-label">
          Match recap & highlights
        </TextLink>
      </div>
    </Card>
  );
}
