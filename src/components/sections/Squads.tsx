import { ArrowRight, ShieldCheck } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { photos } from "@/lib/photos";

export type SquadFigures = {
  // Published players in this squad.
  players: number;
  // From the league table. Null when there is no table or no match played yet.
  goalsFor: number | null;
  goalDifference: number | null;
};

type Stat = { label: string; value: string; highlight?: boolean };

function statsFor(squad: SquadFigures): Stat[] {
  const stats: Stat[] = [];
  if (squad.players > 0) {
    stats.push({ label: "Squad size", value: String(squad.players) });
  }
  if (squad.goalsFor !== null) {
    stats.push({ label: "Goals scored", value: String(squad.goalsFor), highlight: true });
  }
  if (squad.goalDifference !== null) {
    stats.push({
      label: "Goal diff",
      value:
        squad.goalDifference > 0
          ? `+${squad.goalDifference}`
          : String(squad.goalDifference),
    });
  }
  return stats;
}

const cards = [
  {
    id: "men" as const,
    badge: "Men’s team",
    badgeVariant: "orange" as const,
    division: "Senior men",
    title: "Men’s senior team",
    description:
      "Our men’s senior team represents Nansana ASKA in the FAU Futsal Super League.",
    photo: photos.menTeam,
    ctaLabel: "Meet the men’s squad",
  },
  {
    id: "women" as const,
    badge: "Women’s team",
    badgeVariant: "gold" as const,
    division: "Senior women",
    title: "Women’s senior team",
    description:
      "Our women’s senior team represents Nansana ASKA on the court.",
    photo: photos.womenTeam,
    ctaLabel: "Meet the women’s squad",
  },
];

export default function Squads({
  men,
  women,
}: {
  men: SquadFigures;
  women: SquadFigures;
}) {
  const figures = { men, women };

  return (
    <section aria-label="Our squads" className="bg-surface-tint py-16">
      <div className="mx-auto w-full max-w-site px-4">
        <SectionHeading
          align="center"
          className="mx-auto max-w-3xl"
          eyebrow="Our teams"
          eyebrowIcon={
            <ShieldCheck size={16} className="text-brand-orange" aria-hidden />
          }
          title="Our squads — two teams, one shared ambition"
          description="Meet the men’s and women’s teams who represent Nansana ASKA on the court."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cards.map((squad) => {
            const stats = statsFor(figures[squad.id]);
            return (
              <Card key={squad.id} as="article" className="flex flex-col">
                <div className="relative aspect-[16/10]">
                  <Photo
                    photo={squad.photo}
                    decorative
                    sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
                  />
                  <div
                    className="absolute inset-0 bg-linear-to-t from-navy-deep/90 via-navy-deep/20 to-transparent"
                    aria-hidden="true"
                  />
                  <Badge
                    variant={squad.badgeVariant}
                    className="absolute left-4 top-4"
                  >
                    {squad.badge}
                  </Badge>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-label font-bold uppercase tracking-widest text-gold-soft">
                      {squad.division}
                    </p>
                    <h3 className="text-section text-white">{squad.title}</h3>
                  </div>
                </div>

                <div className="flex grow flex-col gap-5 p-5 sm:p-6">
                  <p className="text-ink-muted">{squad.description}</p>

                  {stats.length > 0 && (
                    <dl className="flex flex-wrap justify-around gap-4 rounded-md bg-surface-tint px-4 py-3 text-center">
                      {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col-reverse">
                          <dt className="text-label font-semibold uppercase tracking-wide text-ink-muted">
                            {stat.label}
                          </dt>
                          <dd
                            className={`font-display text-2xl font-extrabold ${
                              stat.highlight ? "text-brand-orange" : "text-navy"
                            }`}
                          >
                            {stat.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <Button
                    href="/team#squads"
                    variant="dark"
                    className="mt-auto w-full"
                    icon={<ArrowRight size={14} aria-hidden />}
                  >
                    {squad.ctaLabel}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
