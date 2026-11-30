"use client";

import { useActionState } from "react";
import { changePasswordAction } from "@/app/admin/(portal)/account/actions";
import PasswordInput from "@/components/admin/PasswordInput";
import { Field, FormMessage } from "@/components/admin/ui";
import Button from "@/components/ui/Button";
import type { FormState } from "@/lib/admin/form-state";

export default function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState(
    changePasswordAction,
    {} as FormState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <Field id="current-password" label="Current password">
        <PasswordInput
          id="current-password"
          name="currentPassword"
          required
          autoComplete="current-password"
        />
      </Field>

      <Field
        id="new-password"
        label="New password"
        hint="At least 12 characters. Three or four random words work well"
      >
        <PasswordInput
          id="new-password"
          name="newPassword"
          required
          minLength={12}
          maxLength={128}
          autoComplete="new-password"
        />
      </Field>

      <Field id="confirm-password" label="Repeat the new password">
        <PasswordInput
          id="confirm-password"
          name="confirmPassword"
          required
          minLength={12}
          maxLength={128}
          autoComplete="new-password"
        />
      </Field>

      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Change password"}
      </Button>

      {state.saved && (
        <p role="status" className="rounded-md bg-surface-tint p-3 text-sm font-semibold text-navy">
          Your password has been changed. Any other devices where you were
          signed in have been signed out.
        </p>
      )}
      <FormMessage state={{ error: state.error }} />
    </form>
  );
}
