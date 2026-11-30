// The club's official social accounts. The footer, the Contact page and the
// Highlights page all read from this one list, so a change here shows
// everywhere. Links are plain profile addresses (tracking parameters that come
// with shared links are removed).

export type SocialPlatform = "youtube" | "instagram" | "tiktok" | "x";

export type SocialAccount = {
  id: string;
  platform: SocialPlatform;
  // Whose account it is.
  team: "club" | "women";
  handle: string;
  url: string;
};

export const platformInfo: Record<
  SocialPlatform,
  { name: string; action: string; iconClass: string }
> = {
  youtube: {
    name: "YouTube",
    action: "Watch on YouTube",
    iconClass: "bg-brand-orange/20 text-gold-deep",
  },
  instagram: {
    name: "Instagram",
    action: "Follow on Instagram",
    iconClass: "bg-brand-gold/30 text-gold-deep",
  },
  tiktok: {
    name: "TikTok",
    action: "Follow on TikTok",
    iconClass: "bg-navy text-gold-soft",
  },
  x: {
    name: "X",
    action: "Follow on X",
    iconClass: "bg-brand-blue/15 text-brand-blue",
  },
};

export const teamLabels: Record<SocialAccount["team"], string> = {
  club: "Club",
  women: "Women’s team",
};

export const socialAccounts: SocialAccount[] = [
  {
    id: "youtube",
    platform: "youtube",
    team: "club",
    handle: "@nansanaaskafutsalclub",
    url: "https://www.youtube.com/@nansanaaskafutsalclub",
  },
  {
    id: "instagram",
    platform: "instagram",
    team: "club",
    handle: "@nansana_aska_futsal_club",
    url: "https://www.instagram.com/nansana_aska_futsal_club/",
  },
  {
    id: "tiktok",
    platform: "tiktok",
    team: "club",
    handle: "@nansana.aska.futs",
    url: "https://www.tiktok.com/@nansana.aska.futs",
  },
  {
    id: "x",
    platform: "x",
    team: "club",
    handle: "@ClubAska58609",
    url: "https://x.com/ClubAska58609",
  },
  {
    id: "instagram-women",
    platform: "instagram",
    team: "women",
    handle: "@askafutsalclubwomen25",
    url: "https://www.instagram.com/askafutsalclubwomen25/",
  },
  {
    id: "tiktok-women",
    platform: "tiktok",
    team: "women",
    handle: "@askafutsalwomen",
    url: "https://www.tiktok.com/@askafutsalwomen",
  },
];

export const clubAccounts = socialAccounts.filter(
  (account) => account.team === "club",
);
export const womenAccounts = socialAccounts.filter(
  (account) => account.team === "women",
);

// For screen readers and tooltips, for example "Nansana ASKA Women on TikTok".
export function accountLabel(account: SocialAccount): string {
  const owner =
    account.team === "women" ? "Nansana ASKA Women" : "Nansana ASKA";
  return `${owner} on ${platformInfo[account.platform].name}`;
}
