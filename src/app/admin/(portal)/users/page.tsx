import type { Metadata } from "next";
import Link from "next/link";
import AdminOnly from "@/components/admin/users/AdminOnly";
import Button from "@/components/ui/Button";
import { getAuth } from "@/lib/admin/auth";
import { formatKampala } from "@/lib/admin/time";
import { accountRoleLabel, accountStatus } from "@/lib/admin/users";
import { listUsers } from "@/lib/admin/users-data";

export const metadata: Metadata = { title: "Users" };

function initialsOf(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export default async function UsersPage() {
  const { user } = await getAuth();
  if (user.role !== "admin") return <AdminOnly />;

  const accounts = await listUsers();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-section text-navy">Users</h1>
          <p className="mt-1 max-w-2xl text-ink-muted">
            People who can sign in to this admin. Administrators can manage
            users and delete content. Editors can add and edit content.
          </p>
        </div>
        <Button href="/admin/users/new">Add user</Button>
      </div>

      <ul className="divide-y divide-surface-strong overflow-hidden rounded-xl bg-white shadow-card">
        {accounts.map((account) => {
          const status = accountStatus(account);
          return (
            <li key={account.id}>
              <Link
                href={`/admin/users/${account.id}`}
                className="flex items-center gap-4 px-4 py-3 hover:bg-surface-tint"
              >
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white"
                >
                  {initialsOf(account.name)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-navy">
                    {account.name}
                    {account.id === user.id && (
                      <span className="ml-2 text-label font-bold uppercase tracking-wide text-gold-deep">
                        You
                      </span>
                    )}
                  </span>
                  <span className="block truncate text-sm text-ink-muted">
                    {account.email}
                  </span>
                </span>
                <span className="hidden text-sm text-ink-muted lg:block">
                  {account.lastLoginAt
                    ? `Last sign-in ${formatKampala(account.lastLoginAt)}`
                    : "Never signed in"}
                </span>
                <span className="hidden rounded-sm bg-surface-tint px-2 py-1 text-label font-bold uppercase text-navy sm:inline">
                  {accountRoleLabel(account.role)}
                </span>
                <span
                  className={`rounded-sm px-2 py-1 text-label font-bold uppercase ${status.className}`}
                >
                  {status.label}
                </span>
                <span className="text-label font-bold uppercase tracking-wide text-navy">
                  Edit
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
