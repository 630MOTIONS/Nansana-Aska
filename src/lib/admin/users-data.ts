import "server-only";
import { apiRequest, unwrap } from "./api";
import { getAuth } from "./auth";
import type { AdminAccount } from "./users-types";

export async function listUsers() {
  const { token } = await getAuth();
  return unwrap(await apiRequest<AdminAccount[]>("/admin/users", { token }));
}

export async function getUser(id: string): Promise<AdminAccount | null> {
  const { token } = await getAuth();
  const result = await apiRequest<AdminAccount>(
    `/admin/users/${encodeURIComponent(id)}`,
    { token },
  );
  if (!result.ok && result.status === 404) return null;
  return unwrap(result);
}
