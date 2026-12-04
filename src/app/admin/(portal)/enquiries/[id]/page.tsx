import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteEnquiryForm from "@/components/admin/enquiries/DeleteEnquiryForm";
import HandledToggle from "@/components/admin/enquiries/HandledToggle";
import Card from "@/components/ui/Card";
import { getAuth } from "@/lib/admin/auth";
import { enquiryTypeLabel } from "@/lib/admin/enquiries";
import { getEnquiry } from "@/lib/admin/enquiries-data";
import { formatKampala } from "@/lib/admin/time";

export const metadata: Metadata = { title: "Enquiry" };

export default async function EnquiryPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { user } = await getAuth();
  const { id } = await props.params;

  const enquiry = await getEnquiry(id);
  if (!enquiry) notFound();

  const handled = enquiry.handledAt !== null;
  const subjectLine = enquiry.subject
    ? `Re: ${enquiry.subject}`
    : "Re: your message to Nansana ASKA Futsal Club";
  const mailto = `mailto:${enquiry.email}?subject=${encodeURIComponent(subjectLine)}`;
  const phoneHref = enquiry.phone
    ? `tel:${enquiry.phone.replace(/[^\d+]/g, "")}`
    : null;

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <Link
          href="/admin/enquiries"
          className="text-sm font-semibold text-navy hover:text-brand-blue"
        >
          ← All enquiries
        </Link>
        <h1 className="mt-2 text-section text-navy">{enquiry.fullName}</h1>
        <p className="mt-2 flex flex-wrap items-center gap-2">
          <span className="rounded-sm bg-surface-tint px-2 py-1 text-label font-bold uppercase text-navy">
            {enquiryTypeLabel(enquiry.type)}
          </span>
          <span
            className={`rounded-sm px-2 py-1 text-label font-bold uppercase ${
              handled ? "bg-surface-strong text-ink-muted" : "bg-brand-orange text-ink"
            }`}
          >
            {handled ? "Handled" : "New"}
          </span>
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card as="section" className="p-6">
          {enquiry.subject && (
            <>
              <h2 className="text-label font-bold uppercase tracking-widest text-ink-muted">
                Subject
              </h2>
              <p className="mt-1 text-card text-navy">{enquiry.subject}</p>
            </>
          )}
          <h2 className="mt-5 text-label font-bold uppercase tracking-widest text-ink-muted">
            Message
          </h2>
          {/* Shown as plain text, exactly as written. */}
          <p className="mt-2 whitespace-pre-wrap break-words text-ink">
            {enquiry.message}
          </p>
        </Card>

        <Card as="section" className="p-6">
          <h2 className="text-card text-navy">Contact details</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-label font-bold uppercase tracking-wide text-ink-muted">
                Email
              </dt>
              <dd className="mt-1 break-all font-semibold text-navy">
                <a href={mailto} className="underline hover:text-brand-blue">
                  {enquiry.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-label font-bold uppercase tracking-wide text-ink-muted">
                Phone
              </dt>
              <dd className="mt-1 font-semibold text-navy">
                {phoneHref && enquiry.phone ? (
                  <a href={phoneHref} className="underline hover:text-brand-blue">
                    {enquiry.phone}
                  </a>
                ) : (
                  <span className="font-normal text-ink-muted">Not given</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-label font-bold uppercase tracking-wide text-ink-muted">
                Organisation
              </dt>
              <dd className="mt-1 text-navy">
                {enquiry.organisation || (
                  <span className="text-ink-muted">Not given</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-label font-bold uppercase tracking-wide text-ink-muted">
                Received
              </dt>
              <dd className="mt-1 text-navy">{formatKampala(enquiry.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-label font-bold uppercase tracking-wide text-ink-muted">
                Agreed to be contacted
              </dt>
              <dd className="mt-1 text-navy">{enquiry.consent ? "Yes" : "No"}</dd>
            </div>
            {enquiry.handledAt && (
              <div>
                <dt className="text-label font-bold uppercase tracking-wide text-ink-muted">
                  Marked as handled
                </dt>
                <dd className="mt-1 text-navy">{formatKampala(enquiry.handledAt)}</dd>
              </div>
            )}
          </dl>
        </Card>
      </div>

      <Card as="section" className="flex flex-wrap items-start gap-4 p-6">
        <a
          href={mailto}
          className="rounded-sm bg-brand-orange px-5 py-3 text-button font-bold uppercase tracking-wide text-ink hover:brightness-95"
        >
          Reply by email
        </a>
        <HandledToggle id={enquiry.id} handled={handled} />
      </Card>

      {user.role === "admin" && (
        <Card as="section" className="border-2 border-red-100 p-6">
          <h2 className="text-card text-red-800">Delete this enquiry</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Removes the message and the sender’s details for good. Only
            administrators can do this. Delete messages you no longer need.
          </p>
          <div className="mt-4">
            <DeleteEnquiryForm id={enquiry.id} />
          </div>
        </Card>
      )}
    </div>
  );
}
