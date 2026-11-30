"use client";

import { useActionState } from "react";
import { Field, FormMessage, controlClass } from "@/components/admin/ui";
import Button from "@/components/ui/Button";
import type { FormState } from "@/lib/admin/form-state";
import { accountRoles } from "@/lib/admin/users";

type Props = {
  action: (previous: FormState, formData: FormData) => Promise<FormState>;
  initial: { name: string; role: string; status: "active" | "inactive" };
  isSelf: boolean;
};

export default function EditUserForm({ action, initial, isSelf }: Props) {
  const [state, formAction, pending] = useActionState(action, {} as FormState);

  return (
    <form action={formAction} className="space-y-5">
      <Field id="edit-name" label="Full name">
        <input
          id="edit-name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={80}
          defaultValue={initial.name}
          className={controlClass}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="edit-role" label="Role">
          <select
            id="edit-role"
            name="role"
            defaultValue={initial.role}
            disabled={isSelf}
            className={controlClass}
          >
            {accountRoles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.label}
              </option>
            ))}
          </select>
        </Field>

        <Field id="edit-status" label="Account">
          <select
            id="edit-status"
            name="status"
            defaultValue={initial.status}
            disabled={isSelf}
            className={controlClass}
          >
            <option value="active">Active (can sign in)</option>
            <option value="inactive">Deactivated (cannot sign in)</option>
          </select>
        </Field>
      </div>

      {isSelf ? (
        <p className="text-sm text-ink-muted">
          You cannot change your own role or deactivate your own account.
          Another administrator can do that.
        </p>
      ) : (
        <p className="text-sm text-ink-muted">
          Deactivating someone signs them out straight away. Their account and
          name stay in the records.
        </p>
      )}

      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Save changes"}
      </Button>
      <FormMessage state={state} />
    </form>
  );
}
