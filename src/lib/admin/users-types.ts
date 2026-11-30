import type { AdminRole } from "./types";

export type AdminAccount = {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  active: boolean;
  // True until the person has replaced their temporary password.
  mustChangePassword: boolean;
  lastLoginAt: string | null;
  createdAt: string;
};

// What the actions that create an account or reset a password return. The
// temporary password is shown once and is not stored anywhere in the site.
export type PasswordRevealState = {
  error?: string;
  saved?: boolean;
  temporaryPassword?: string;
  name?: string;
  email?: string;
};
