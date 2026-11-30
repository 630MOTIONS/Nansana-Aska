import Link from "next/link";
import Card from "@/components/ui/Card";

export default function AdminOnly() {
  return (
    <Card as="section" className="max-w-xl p-8">
      <h1 className="text-card text-navy">Administrators only</h1>
      <p className="mt-2 text-ink-muted">
        Only administrators can manage users. Ask an administrator if you need
        someone added or changed.
      </p>
      <Link
        href="/admin"
        className="mt-4 inline-block text-label font-bold uppercase tracking-wide text-navy underline hover:text-brand-blue"
      >
        Back to the dashboard
      </Link>
    </Card>
  );
}
