"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { createUserAction } from "@/app/admin/(portal)/users/actions";
import { Field, FormMessage, controlClass } from "@/components/admin/ui";
import TemporaryPasswordPanel from "@/components/admin/users/TemporaryPasswordPanel";
import Button from "@/components/ui/Button";
import { accountRoles } from "@/lib/admin/users";
import type { PasswordRevealState } from "@/lib/admin/users-types";

function CreateForm({ onAnother }: { onAnother: () => void }) {
  const [state, formAction, pending] = useActionState(
    createUserAction,
    {} as PasswordRevealState,
  );

  if (state.temporaryPassword && state.email) {
    return (
      <div className="space-y-5">
        <TemporaryPasswordPanel
          name={state.name ?? state.email}
          email={state.email}
          password={state.temporaryPassword}
        />
        <div className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={onAnother}
            className="rounded-sm bg-surface-tint px-4 py-2 text-button font-bold uppercase tracking-wide text-navy hover:bg-surface-strong"
          >
            Add another person
          </button>
          <Link
            href="/admin/users"
            className="text-label font-bold uppercase tracking-wide text-navy underline hover:text-brand-blue"
          >
            Back to all users
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" autoComplete="off">
      <Field id="user-name" label="Full name">
        <input
          id="user-name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={80}
          autoComplete="off"
          className={controlClass}
        />
      </Field>

      <Field id="user-email" label="Email address" hint="They sign in with this">
        <input
          id="user-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="off"
          className={controlClass}
        />
      </Field>

      <fieldset className="space-y-3">
        <legend className="mb-1.5 text-label font-bold uppercase tracking-wide text-ink">
          Role
        </legend>
        {accountRoles.map((role) => (
          <label
            key={role.id}
            className="flex items-start gap-3 rounded-lg border-2 border-surface-strong p-3 has-[:checked]:border-navy"
          >
            <input
              type="radio"
              name="role"
              value={role.id}
              defaultChecked={role.id === "editor"}
              className="mt-1 h-4 w-4 accent-navy"
            />
            <span>
              <span className="block font-semibold text-navy">{role.label}</span>
              <span className="block text-sm text-ink-muted">{role.help}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <Button type="submit" disabled={pending}>
        {pending ? "Creating..." : "Create account"}
      </Button>
      <FormMessage state={state} />
    </form>
  );
}

export default function NewUserForm() {
  // Changing the key starts a fresh form (and forgets the shown password).
  const [round, setRound] = useState(0);
  return <CreateForm key={round} onAnother={() => setRound((n) => n + 1)} />;
}
