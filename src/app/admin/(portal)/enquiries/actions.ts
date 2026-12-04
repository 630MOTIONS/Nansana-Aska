"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { actionError, apiRequest } from "@/lib/admin/api";
import { getAuth } from "@/lib/admin/auth";
import type { FormState } from "@/lib/admin/form-state";

export async function setHandledAction(
  id: string,
  handled: boolean,
  _previous: FormState,
  _formData: FormData,
): Promise<FormState> {
  const { token } = await getAuth();

  const result = await apiRequest(`/admin/enquiries/${encodeURIComponent(id)}`, {
    method: "PATCH",
    token,
    body: { handled },
  });
  if (!result.ok) return actionError(result);

  revalidatePath("/admin", "layout");
  return { saved: true };
}

export async function deleteEnquiryAction(
  id: string,
  _previous: FormState,
  _formData: FormData,
): Promise<FormState> {
  const { token } = await getAuth();

  const result = await apiRequest(`/admin/enquiries/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
  if (!result.ok) return actionError(result);

  revalidatePath("/admin", "layout");
  redirect("/admin/enquiries");
}
