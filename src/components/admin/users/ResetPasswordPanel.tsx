"use client";

import { useActionState } from "react";
import { resetPasswordAction } from "@/app/admin/(portal)/users/actions";
import { FormMessage } from "@/components/admin/ui";
import TemporaryPasswordPanel from "@/components/admin/users/TemporaryPasswordPanel";
import type { PasswordRevealState } from "@/lib/admin/users-types";

export default function ResetPasswordPanel({ id, name }: { id: string; name: string }) {
  const [state, formAction, pending] = useActionState(
    resetPasswordAction.bind(null, id),
    {} as PasswordRevealState,
  );

  return (
    <div className="space-y-4">
      {state.temporaryPassword && state.email && (
        <TemporaryPasswordPanel
          name={state.name ?? name}
          email={state.email}
          password={state.temporaryPassword}
        />
      )}

      <form
        action={formAction}
        onSubmit={(event) => {
          if (
            !window.confirm(
              `Reset the password for ${name}? They will be signed out everywhere and need the new temporary password to get back in.`,
            )
          ) {
            event.preventDefault();
          }
        }}
      >
        <button
          type="submit"
          disabled={pending}
          className="rounded-sm bg-surface-tint px-4 py-2 text-button font-bold uppercase tracking-wide text-navy hover:bg-surface-strong disabled:opacity-60"
        >
          {pending ? "Resetting..." : "Reset password"}
        </button>
        <FormMessage state={{ error: state.error }} />
      </form>
    </div>
  );
}
