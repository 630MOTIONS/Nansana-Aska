"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { actionError, apiRequest } from "@/lib/admin/api";
import { getSession } from "@/lib/admin/auth";
import type { FormState } from "@/lib/admin/form-state";

export async function changePasswordAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  // getSession, not getAuth: this must work while on a temporary password.
  const { token, user } = await getSession();

  const current = String(formData.get("currentPassword") ?? "");
  const next = String(formData.get("newPassword") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");

  if (!current) return { error: "Enter your current password." };
  if (next.length < 12) {
    return { error: "The new password must be at least 12 characters." };
  }
  if (next !== confirm) return { error: "The two new passwords do not match." };
  if (next === current) {
    return { error: "Choose a password that is different from the current one." };
  }

  const result = await apiRequest("/auth/change-password", {
    method: "POST",
    token,
    body: { currentPassword: current, newPassword: next },
  });
  if (!result.ok) return actionError(result);

  revalidatePath("/admin", "layout");
  if (user.mustChangePassword) redirect("/admin");
  return { saved: true };
}
