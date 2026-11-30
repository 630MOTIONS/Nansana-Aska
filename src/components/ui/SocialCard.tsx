import { ExternalLink } from "lucide-react";
import SocialIcon from "@/components/ui/SocialIcon";
import { platformInfo, teamLabels } from "@/lib/social";
import type { SocialAccount } from "@/lib/social";

// One account as a card. The whole card is the link, and it opens in a new tab.
export default function SocialCard({ account }: { account: SocialAccount }) {
  const info = platformInfo[account.platform];

  return (
    <a
      href={account.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full flex-col gap-1 rounded-xl bg-white p-5 shadow-card transition-shadow hover:shadow-lg focus-visible:outline-4 focus-visible:outline-brand-orange"
    >
      <span
        className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${info.iconClass}`}
      >
        <SocialIcon platform={account.platform} size={20} />
      </span>
      <span className="text-label font-bold uppercase tracking-widest text-ink-muted">
        {teamLabels[account.team]}
      </span>
      <span className="break-all font-display text-card font-extrabold normal-case text-navy">
        {account.handle}
      </span>
      <span className="mt-auto flex items-center justify-between pt-6 text-label font-bold uppercase tracking-wide text-gold-deep">
        {info.action}
        <ExternalLink size={14} aria-hidden />
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
