import UserDropdown from "@/components/admin/UserDropdown";
import { getSession } from "@/lib/admin/auth";

// Uses getSession (not getAuth) so the menu also shows on the Account page for
// someone who still has to choose a new password.
export default async function UserMenu() {
  const { user } = await getSession();
  return <UserDropdown name={user.name} email={user.email} role={user.role} />;
}
