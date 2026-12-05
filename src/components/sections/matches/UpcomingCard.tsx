import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { formatShortDate, formatTime } from "@/lib/public/match-format";
import { ourSide, squadLabels } from "@/lib/public/match-meta";
import type { PublicMatch } from "@/lib/public/match-meta";

const sideLabel = { home: "Home", away: "Away", neutral: "Neutral" } as const;
const sideStyle = {
  home: "bg-surface-tint text-navy",
  away: "bg-brand-orange/20 text-gold-deep",
  neutral: "bg-surface-tint text-navy",
} as const;

export default function UpcomingCard({ match }: { match: PublicMatch }) {
  const squad = match.competition.squad;
  const side = ourSide(match);

  return (
    <Card
      as="article"
      className="relative flex h-full flex-col focus-within:ring-4 focus-within:ring-brand-orange"
    >
      <div className="flex items-center justify-between gap-2 bg-surface-tint px-4 py-2 text-label font-bold uppercase tracking-wide">
        <span className={squad === "men" ? "text-brand-blue" : "text-gold-deep"}>
          {squadLabels[squad]}
        </span>
        <span className="text-ink-muted">{match.stage}</span>
      </div>

      <div className="flex grow flex-col gap-4 p-5">
        <div className="flex flex-wrap gap-2">
          <Badge variant={squad === "women" ? "gold" : "tint"}>
            {match.competition.name}
          </Badge>
          <span
            className={`rounded-sm px-2 py-1 text-label font-bold uppercase tracking-wide ${sideStyle[side]}`}
          >
            {sideLabel[side]}
          </span>
        </div>

        <div>
          <p className="font-display text-card font-extrabold uppercase text-navy">
            {match.home.name}
          </p>
          <p className="text-label font-semibold uppercase text-ink-muted">vs</p>
          <p className="font-display text-card font-extrabold uppercase text-navy">
            {match.away.name}
          </p>
        </div>

        <div className="space-y-1 rounded-md bg-surface-tint p-3 text-sm text-ink-muted">
          <p className="flex items-center gap-2">
            <Clock size={14} aria-hidden />
            {formatShortDate(match.kickoffAt)} • {formatTime(match.kickoffAt)} EAT
          </p>
          <p className="flex items-center gap-2">
            <MapPin size={14} aria-hidden />
            {match.venue ?? "Venue to be confirmed"}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <Badge variant="tint" className="rounded-full px-3">
            {match.status === "live" ? "Live" : "Scheduled"}
          </Badge>
          <Link
            href={`/matches/${match.slug}`}
            className="text-label font-bold uppercase tracking-wide text-navy after:absolute after:inset-0 after:content-['']"
          >
            Match details →
          </Link>
        </div>
      </div>
    </Card>
  );
}
