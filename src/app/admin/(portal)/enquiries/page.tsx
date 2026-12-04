import type { Metadata } from "next";
import Link from "next/link";
import { controlClass } from "@/components/admin/ui";
import Button from "@/components/ui/Button";
import { getAuth } from "@/lib/admin/auth";
import { enquiryTypeLabel, enquiryTypes } from "@/lib/admin/enquiries";
import { listEnquiries } from "@/lib/admin/enquiries-data";
import type {
  EnquiryStatusFilter,
  EnquiryTypeId,
} from "@/lib/admin/enquiries-types";
import { formatKampala } from "@/lib/admin/time";

export const metadata: Metadata = { title: "Enquiries" };

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function EnquiriesPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await getAuth();
  const query = await props.searchParams;

  const rawStatus = first(query.status);
  const status: EnquiryStatusFilter | undefined =
    rawStatus === "new" || rawStatus === "handled" ? rawStatus : undefined;

  const rawType = first(query.type);
  const type: EnquiryTypeId | undefined = enquiryTypes.find(
    (item) => item.id === rawType,
  )?.id;

  const q = (first(query.q) ?? "").trim().slice(0, 100);
  const page = Math.max(1, Number.parseInt(first(query.page) ?? "1", 10) || 1);

  const list = await listEnquiries({ status, type, q: q || undefined, page });
  const totalPages = Math.max(1, Math.ceil(list.total / list.pageSize));

  // Links keep the other filters. Passing null clears one.
  function link(changes: { status?: EnquiryStatusFilter | null; page?: number }) {
    const params = new URLSearchParams();
    const nextStatus = changes.status === undefined ? status : changes.status;
    if (nextStatus) params.set("status", nextStatus);
    if (type) params.set("type", type);
    if (q) params.set("q", q);
    if (changes.page && changes.page > 1) params.set("page", String(changes.page));
    const text = params.toString();
    return `/admin/enquiries${text ? `?${text}` : ""}`;
  }

  const tabs: { label: string; value: EnquiryStatusFilter | null }[] = [
    { label: "All", value: null },
    { label: `New (${list.newCount})`, value: "new" },
    { label: "Handled", value: "handled" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-section text-navy">Enquiries</h1>
        <p className="mt-1 max-w-2xl text-ink-muted">
          Messages sent through the website’s Contact form. They contain
          personal details, so share them only with people who need them.
        </p>
      </div>

      <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = (tab.value ?? undefined) === status;
          return (
            <Link
              key={tab.label}
              href={link({ status: tab.value })}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-4 py-1.5 text-label font-bold uppercase tracking-wide ${
                active
                  ? "bg-navy text-white"
                  : "bg-white text-navy hover:bg-surface-strong"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <form
        method="get"
        action="/admin/enquiries"
        className="flex flex-wrap items-end gap-3 rounded-xl bg-white p-4 shadow-card"
      >
        {status && <input type="hidden" name="status" value={status} />}
        <div className="min-w-56 flex-1">
          <label
            htmlFor="enquiry-search"
            className="mb-1.5 block text-label font-bold uppercase tracking-wide text-ink"
          >
            Search
          </label>
          <input
            id="enquiry-search"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Name, email, subject or message"
            maxLength={100}
            className={controlClass}
          />
        </div>
        <div>
          <label
            htmlFor="enquiry-type"
            className="mb-1.5 block text-label font-bold uppercase tracking-wide text-ink"
          >
            Type
          </label>
          <select
            id="enquiry-type"
            name="type"
            defaultValue={type ?? ""}
            className={controlClass}
          >
            <option value="">All types</option>
            {enquiryTypes.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <Button type="submit">Search</Button>
        {(q || type) && (
          <Link
            href={link({}).split("?")[0] + (status ? `?status=${status}` : "")}
            className="pb-3 text-label font-bold uppercase tracking-wide text-navy underline hover:text-brand-blue"
          >
            Clear filters
          </Link>
        )}
      </form>

      <p className="text-sm text-ink-muted" aria-live="polite">
        {list.total} {list.total === 1 ? "enquiry" : "enquiries"}
      </p>

      {list.items.length === 0 ? (
        <p className="rounded-xl bg-white p-8 text-center text-ink-muted shadow-card">
          {status === "new"
            ? "No new enquiries. Everything has been handled."
            : "No enquiries to show."}
        </p>
      ) : (
        <ul className="divide-y divide-surface-strong overflow-hidden rounded-xl bg-white shadow-card">
          {list.items.map((enquiry) => {
            const isNew = enquiry.handledAt === null;
            return (
              <li key={enquiry.id}>
                <Link
                  href={`/admin/enquiries/${enquiry.id}`}
                  className="flex items-start gap-4 px-4 py-3 hover:bg-surface-tint"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${
                      isNew ? "bg-brand-orange" : "bg-transparent"
                    }`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span
                        className={`truncate text-navy ${isNew ? "font-bold" : "font-semibold"}`}
                      >
                        {enquiry.fullName}
                      </span>
                      <span className="rounded-sm bg-surface-tint px-2 py-0.5 text-label font-bold uppercase text-navy">
                        {enquiryTypeLabel(enquiry.type)}
                      </span>
                      {isNew && (
                        <span className="rounded-sm bg-brand-orange px-2 py-0.5 text-label font-bold uppercase text-ink">
                          New
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-ink">
                      {enquiry.subject || enquiry.preview}
                    </span>
                    {enquiry.subject && (
                      <span className="block truncate text-sm text-ink-muted">
                        {enquiry.preview}
                      </span>
                    )}
                  </span>
                  <span className="hidden shrink-0 text-right text-sm text-ink-muted sm:block">
                    {formatKampala(enquiry.createdAt)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {totalPages > 1 && (
        <nav aria-label="Pages" className="flex items-center justify-between">
          {page > 1 ? (
            <Link
              href={link({ page: page - 1 })}
              className="text-label font-bold uppercase tracking-wide text-navy underline hover:text-brand-blue"
            >
              ← Newer
            </Link>
          ) : (
            <span />
          )}
          <span className="text-sm text-ink-muted">
            Page {page} of {totalPages}
          </span>
          {page < totalPages ? (
            <Link
              href={link({ page: page + 1 })}
              className="text-label font-bold uppercase tracking-wide text-navy underline hover:text-brand-blue"
            >
              Older →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}
