import type { AdminAccount } from "./users-types";

export const accountRoles = [
  {
    id: "editor",
    label: "Editor",
    help: "Can add and edit matches, results, news, photos, videos and people.",
  },
  {
    id: "admin",
    label: "Administrator",
    help: "Everything an editor can do, plus deleting content and managing users.",
  },
] as const;

export function accountRoleLabel(role: AdminAccount["role"]): string {
  return role === "admin" ? "Administrator" : "Editor";
}

export function accountStatus(account: AdminAccount): {
  label: string;
  className: string;
} {
  if (!account.active) {
    return { label: "Deactivated", className: "bg-surface-strong text-ink-muted" };
  }
  if (account.mustChangePassword) {
    return { label: "Temporary password", className: "bg-brand-gold text-ink" };
  }
  return { label: "Active", className: "bg-surface-tint text-navy" };
}
