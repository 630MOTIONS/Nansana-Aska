"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type Props = { name: string; email: string; password: string };

const buttonClass =
  "inline-flex items-center gap-2 rounded-sm bg-white px-3 py-2 text-label font-bold uppercase tracking-wide text-navy ring-1 ring-surface-strong hover:bg-surface-strong";

// Shows a temporary password once. After this screen it cannot be seen again;
// the only way to get a new one is to reset the password.
export default function TemporaryPasswordPanel({ name, email, password }: Props) {
  const [copied, setCopied] = useState<"password" | "details" | null>(null);

  async function copy(kind: "password" | "details", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  }

  function details() {
    return [
      "Nansana ASKA website admin",
      `Sign in: ${window.location.origin}/admin/login`,
      `Email: ${email}`,
      `Temporary password: ${password}`,
      "You will be asked to choose your own password the first time you sign in.",
    ].join("\n");
  }

  return (
    <div
      role="status"
      className="space-y-4 rounded-xl border-2 border-brand-gold bg-surface-tint p-5"
    >
      <p className="font-semibold text-navy">
        Account ready for {name}. Copy the temporary password now: it is shown
        only once.
      </p>

      <dl className="space-y-3 text-sm">
        <div>
          <dt className="text-label font-bold uppercase tracking-wide text-ink-muted">
            Email
          </dt>
          <dd className="break-all font-semibold text-navy">{email}</dd>
        </div>
        <div>
          <dt className="text-label font-bold uppercase tracking-wide text-ink-muted">
            Temporary password
          </dt>
          <dd className="mt-1 select-all break-all rounded-md bg-white px-3 py-2 font-mono text-base font-bold text-navy ring-1 ring-surface-strong">
            {password}
          </dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => copy("password", password)} className={buttonClass}>
          {copied === "password" ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
          {copied === "password" ? "Copied" : "Copy password"}
        </button>
        <button type="button" onClick={() => copy("details", details())} className={buttonClass}>
          {copied === "details" ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
          {copied === "details" ? "Copied" : "Copy sign-in details"}
        </button>
      </div>

      <p className="text-sm text-ink-muted">
        Give it to {name} privately, for example in person or by phone, not in
        a group chat. They will be asked to choose a new password the first
        time they sign in, and nothing else opens until they do.
      </p>
    </div>
  );
}
