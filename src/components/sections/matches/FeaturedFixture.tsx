import { MapPin } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import TeamLogo from "@/components/ui/TeamLogo";
import { formatLongDate, formatTime, ordinal } from "@/lib/public/match-format";
import type { PublicMatch, PublicTeam } from "@/lib/public/match-meta";

function TeamPanel({
  team,
  label,
  position,
}: {
  team: PublicTeam;
  label: string;
  position?: number;
}) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="text-label font-bold uppercase tracking-widest text-gold-soft">
        {label}
      </p>
      <TeamLogo
        name={team.name}
        isClub={team.isOurs}
        logo={team.logo ?? undefined}
        size="lg"
      />
      <h3 className="text-section text-white">{team.name}</h3>
      {position && (
        <p className="text-label font-semibold uppercase tracking-wide text-white/70">
          {ordinal(position)} position
        </p>
      )}
    </div>
  );
}

export default function FeaturedFixture({
  match,
  positions,
}: {
  match: PublicMatch;
  // Table position by team, for the competition that has a public table.
  positions: Record<string, number>;
}) {
  return (
    <article className="overflow-hidden rounded-2xl bg-linear-to-br from-navy to-navy-deep text-white shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:px-8">
        <Badge variant="onDark">
          {match.competition.name} • {match.stage}
        </Badge>
        <Badge variant="orange">
          {match.status === "live" ? "Live" : "Scheduled"}
        </Badge>
      </div>

      <div className="grid items-center gap-8 px-5 py-8 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        <TeamPanel
          team={match.home}
          label="Home side"
          position={positions[match.home.slug]}
        />
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="rounded-lg bg-brand-gold px-4 py-3 font-display text-3xl font-extrabold text-ink">
            VS
          </span>
          <p className="font-display text-2xl font-bold text-gold-soft">
            {formatTime(match.kickoffAt)} EAT
          </p>
          <p className="text-label font-semibold uppercase tracking-wide text-white/80">
            {formatLongDate(match.kickoffAt)}
          </p>
        </div>
        <TeamPanel
          team={match.away}
          label="Away side"
          position={positions[match.away.slug]}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-white/10 px-5 py-4 sm:px-8">
        <p className="inline-flex items-center gap-2 text-sm text-white/85">
          <MapPin size={16} className="text-brand-orange" aria-hidden />
          {match.venue ?? "Venue to be confirmed"}
        </p>
        <Button href={`/matches/${match.slug}`}>Match preview & details</Button>
      </div>
    </article>
  );
}
