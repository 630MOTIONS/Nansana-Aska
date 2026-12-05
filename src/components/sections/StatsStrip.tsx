import type { ReactNode } from "react";
import { Landmark, TrendingUp, Trophy, Users } from "lucide-react";
import Card from "@/components/ui/Card";
import { clubFacts } from "@/lib/club-facts";

type Stat = {
  label: string;
  icon: ReactNode;
  value: string;
  note: string;
};

// Static class names, because Tailwind cannot see names built at runtime.
const columns = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
} as const;

// Numbers come from the admin. A figure with nothing behind it is left out.
export default function StatsStrip({
  players,
  matchesPlayed,
}: {
  players: number;
  matchesPlayed: number;
}) {
  const stats: Stat[] = [
    ...(clubFacts.foundedYear
      ? [
          {
            label: "Foundation",
            icon: <Landmark size={14} aria-hidden />,
            value: `Est. ${clubFacts.foundedYear}`,
            note: "Based in Nansana, Wakiso District.",
          },
        ]
      : []),
    {
      label: "Squads",
      icon: <Users size={14} aria-hidden />,
      value: "Men & Women",
      note: "Two teams representing Nansana ASKA.",
    },
    ...(players > 0
      ? [
          {
            label: "Players",
            icon: <TrendingUp size={14} aria-hidden />,
            value: String(players),
            note: "Meet them on our Team page.",
          },
        ]
      : []),
    ...(matchesPlayed > 0
      ? [
          {
            label: "Matches played",
            icon: <Trophy size={14} aria-hidden />,
            value: String(matchesPlayed),
            note: "Final scores are on our Matches page.",
          },
        ]
      : []),
  ];

  const grid = columns[Math.min(stats.length, 4) as 1 | 2 | 3 | 4];

  return (
    <section aria-label="Club at a glance" className="-mt-20 px-4 lg:-mt-24">
      <Card className="mx-auto w-full max-w-site p-6 lg:p-8">
        <dl className={`grid gap-6 sm:grid-cols-2 ${grid} lg:gap-0`}>
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="lg:border-l lg:border-surface-tint lg:px-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <dt className="inline-flex items-center gap-1.5 text-label font-bold uppercase tracking-widest text-ink-muted">
                {stat.icon}
                {stat.label}
              </dt>
              <dd className="mt-2">
                <span className="block font-display text-4xl font-extrabold uppercase leading-none text-navy">
                  {stat.value}
                </span>
                <span className="mt-2 block text-sm text-ink-muted">
                  {stat.note}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Card>
    </section>
  );
}
