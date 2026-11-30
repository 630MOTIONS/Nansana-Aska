import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdminOnly from "@/components/admin/users/AdminOnly";
import DeleteUserForm from "@/components/admin/users/DeleteUserForm";
import EditUserForm from "@/components/admin/users/EditUserForm";
import ResetPasswordPanel from "@/components/admin/users/ResetPasswordPanel";
import Card from "@/components/ui/Card";
import { getAuth } from "@/lib/admin/auth";
import { formatKampala } from "@/lib/admin/time";
import { accountRoleLabel, accountStatus } from "@/lib/admin/users";
import { getUser } from "@/lib/admin/users-data";
import { updateUserAction } from "../actions";

export const metadata: Metadata = { title: "Edit user" };

export default async function EditUserPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { user } = await getAuth();
  if (user.role !== "admin") return <AdminOnly />;

  const { id } = await props.params;
  const account = await getUser(id);
  if (!account) notFound();

  const isSelf = account.id === user.id;
  const status = accountStatus(account);

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <Link
          href="/admin/users"
          className="text-sm font-semibold text-navy hover:text-brand-blue"
        >
          ← All users
        </Link>
        <h1 className="mt-2 text-section text-navy">{account.name}</h1>
        <p className="mt-1 text-ink-muted">{account.email}</p>
      </div>

      <Card as="section" className="p-6">
        <dl className="grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-label font-bold uppercase tracking-wide text-ink-muted">
              Role
            </dt>
            <dd className="mt-1 font-semibold text-navy">
              {accountRoleLabel(account.role)}
            </dd>
          </div>
          <div>
            <dt className="text-label font-bold uppercase tracking-wide text-ink-muted">
              Status
            </dt>
            <dd className="mt-1">
              <span
                className={`rounded-sm px-2 py-1 text-label font-bold uppercase ${status.className}`}
              >
                {status.label}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-label font-bold uppercase tracking-wide text-ink-muted">
              Last sign-in
            </dt>
            <dd className="mt-1 text-navy">
              {account.lastLoginAt ? formatKampala(account.lastLoginAt) : "Never"}
            </dd>
          </div>
        </dl>
      </Card>

      <Card as="section" className="p-6">
        <h2 className="text-card text-navy">Details</h2>
        <div className="mt-4">
          <EditUserForm
            action={updateUserAction.bind(null, account.id)}
            isSelf={isSelf}
            initial={{
              name: account.name,
              role: account.role,
              status: account.active ? "active" : "inactive",
            }}
          />
        </div>
      </Card>

      {!isSelf && (
        <Card as="section" className="p-6">
          <h2 className="text-card text-navy">Reset password</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Use this when someone has forgotten their password. It creates a new
            temporary password (shown once), signs them out everywhere, and
            makes them choose a new password at their next sign-in.
          </p>
          <div className="mt-4">
            <ResetPasswordPanel id={account.id} name={account.name} />
          </div>
        </Card>
      )}

      {!isSelf && !account.active && (
        <Card as="section" className="border-2 border-red-100 p-6">
          <h2 className="text-card text-red-800">Delete this user</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Removes the account for good. Only deactivated accounts can be
            deleted. Content they created stays on the website.
          </p>
          <div className="mt-4">
            <DeleteUserForm id={account.id} name={account.name} />
          </div>
        </Card>
      )}
    </div>
  );
}
