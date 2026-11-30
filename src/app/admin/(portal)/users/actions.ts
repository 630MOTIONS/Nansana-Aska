"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { actionError, apiRequest } from "@/lib/admin/api";
import { getAuth } from "@/lib/admin/auth";
import type { FormState } from "@/lib/admin/form-state";
import type { AdminAccount, PasswordRevealState } from "@/lib/admin/users-types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function refresh() {
  revalidatePath("/admin", "layout");
}

export async function createUserAction(
  _previous: PasswordRevealState,
  formData: FormData,
): Promise<PasswordRevealState> {
  const { token } = await getAuth();

  const name = text(formData, "name");
  const email = text(formData, "email").toLowerCase();
  const role = text(formData, "role");
  if (name.length < 2) return { error: "Enter the person’s full name." };
  if (!EMAIL.test(email)) return { error: "Enter a valid email address." };
  if (role !== "admin" && role !== "editor") return { error: "Choose a role." };

  const result = await apiRequest<{
    user: AdminAccount;
    temporaryPassword: string;
  }>("/admin/users", { method: "POST", token, body: { name, email, role } });
  if (!result.ok) return actionError(result);

  refresh();
  return {
    saved: true,
    temporaryPassword: result.data.temporaryPassword,
    name: result.data.user.name,
    email: result.data.user.email,
  };
}

export async function updateUserAction(
  id: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const { token } = await getAuth();

  const name = text(formData, "name");
  if (name.length < 2) return { error: "Enter the person’s full name." };

  // The role and status controls are disabled on your own account, so they are
  // simply absent from the form then.
  const role = text(formData, "role");
  if (role && role !== "admin" && role !== "editor") {
    return { error: "Choose a valid role." };
  }
  const status = text(formData, "status");
  if (status && status !== "active" && status !== "inactive") {
    return { error: "Choose a valid status." };
  }

  const result = await apiRequest(`/admin/users/${encodeURIComponent(id)}`, {
    method: "PATCH",
    token,
    body: {
      name,
      ...(role ? { role } : {}),
      ...(status ? { active: status === "active" } : {}),
    },
  });
  if (!result.ok) return actionError(result);

  refresh();
  return { saved: true };
}

export async function resetPasswordAction(
  id: string,
  _previous: PasswordRevealState,
  _formData: FormData,
): Promise<PasswordRevealState> {
  const { token } = await getAuth();

  const result = await apiRequest<{
    user: AdminAccount;
    temporaryPassword: string;
  }>(`/admin/users/${encodeURIComponent(id)}/reset-password`, {
    method: "POST",
    token,
  });
  if (!result.ok) return actionError(result);

  refresh();
  return {
    saved: true,
    temporaryPassword: result.data.temporaryPassword,
    name: result.data.user.name,
    email: result.data.user.email,
  };
}

export async function deleteUserAction(
  id: string,
  _previous: FormState,
  _formData: FormData,
): Promise<FormState> {
  const { token } = await getAuth();

  const result = await apiRequest(`/admin/users/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
  if (!result.ok) return actionError(result);

  refresh();
  redirect("/admin/users");
}
