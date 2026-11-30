"use client";

import { useActionState } from "react";
import { deleteUserAction } from "@/app/admin/(portal)/users/actions";
import { FormMessage } from "@/components/admin/ui";
import type { FormState } from "@/lib/admin/form-state";

export default function DeleteUserForm({ id, name }: { id: string; name: string }) {
  const [state, formAction, pending] = useActionState(
    deleteUserAction.bind(null, id),
    {} as FormState,
  );

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm(`Delete ${name}? This cannot be undone.`)) {
          event.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        disabled={pending}
        className="rounded-sm bg-red-700 px-4 py-2 text-button font-bold uppercase tracking-wide text-white hover:bg-red-800 disabled:opacity-60"
      >
        {pending ? "Deleting..." : "Delete user"}
      </button>
      <FormMessage state={state} />
    </form>
  );
}
