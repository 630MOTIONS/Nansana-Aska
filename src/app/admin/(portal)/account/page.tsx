import type { Metadata } from "next";
import ChangePasswordForm from "@/components/admin/users/ChangePasswordForm";
import Card from "@/components/ui/Card";
import { getSession } from "@/lib/admin/auth";
import { accountRoleLabel } from "@/lib/admin/users";

export const metadata: Metadata = { title: "My account" };

export default async function AccountPage() {
  // getSession, not getAuth: this page must open for someone who still has to
  // choose a new password.
  const { user } = await getSession();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-section text-navy">My account</h1>
        <p className="mt-1 text-ink-muted">
          {user.name} · {user.email} · {accountRoleLabel(user.role)}
        </p>
      </div>

      {user.mustChangePassword && (
        <p
          role="alert"
          className="rounded-xl border-2 border-brand-gold bg-surface-tint p-4 font-semibold text-navy"
        >
          You are using a temporary password. Choose your own password to
          continue to the admin.
        </p>
      )}

      <Card as="section" className="p-6">
        <h2 className="text-card text-navy">Change password</h2>
        <div className="mt-4">
          <ChangePasswordForm />
        </div>
      </Card>
    </div>
  );
}
