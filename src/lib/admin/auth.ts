import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { apiRequest, unwrap } from "./api";
import { getSessionToken } from "./session";
import type { AdminUser } from "./types";

export type SessionUser = AdminUser & { mustChangePassword: boolean };

// Reads the session. It does not send people on a temporary password to the
// Account page, so only the Account page and the user menu use it directly.
// cache() makes repeated calls within one request cost a single API call.
export const getSession = cache(async () => {
  const token = await getSessionToken();
  if (!token) redirect("/admin/login");
  const user = unwrap(await apiRequest<SessionUser>("/auth/me", { token }));
  return { token, user };
});

// The one place that checks the session for pages and actions. Call it at the
// top of every admin page and every admin action. The API decides whether the
// session is valid. Someone still on a temporary password is sent to choose a
// new one first.
export const getAuth = cache(async () => {
  const session = await getSession();
  if (session.user.mustChangePassword) redirect("/admin/account?required=1");
  return session;
});
