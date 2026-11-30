import type { Metadata } from "next";
import Link from "next/link";
import AdminOnly from "@/components/admin/users/AdminOnly";
import NewUserForm from "@/components/admin/users/NewUserForm";
import Card from "@/components/ui/Card";
import { getAuth } from "@/lib/admin/auth";

export const metadata: Metadata = { title: "Add user" };

export default async function NewUserPage() {
  const { user } = await getAuth();
  if (user.role !== "admin") return <AdminOnly />;

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <Link
          href="/admin/users"
          className="text-sm font-semibold text-navy hover:text-brand-blue"
        >
          ← All users
        </Link>
        <h1 className="mt-2 text-section text-navy">Add user</h1>
        <p className="mt-1 text-ink-muted">
          The site creates a temporary password and shows it once. The person
          chooses their own password the first time they sign in.
        </p>
      </div>

      <Card className="p-6">
        <NewUserForm />
      </Card>
    </div>
  );
}
