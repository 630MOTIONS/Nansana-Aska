"use client";

import { useActionState } from "react";
import { setHandledAction } from "@/app/admin/(portal)/enquiries/actions";
import { FormMessage } from "@/components/admin/ui";
import type { FormState } from "@/lib/admin/form-state";

export default function HandledToggle({
  id,
  handled,
}: {
  id: string;
  handled: boolean;
}) {
  const [state, formAction, pending] = useActionState(
    setHandledAction.bind(null, id, !handled),
    {} as FormState,
  );

  return (
    <form action={formAction}>
      <button
        type="submit"
        disabled={pending}
        className="rounded-sm bg-surface-tint px-4 py-2 text-button font-bold uppercase tracking-wide text-navy hover:bg-surface-strong disabled:opacity-60"
      >
        {pending ? "Saving..." : handled ? "Mark as new" : "Mark as handled"}
      </button>
      <FormMessage state={{ error: state.error }} />
    </form>
  );
}
