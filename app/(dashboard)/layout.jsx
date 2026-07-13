import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import DashboardShell from "@/components/layout/DashboardShell";
import { SESSION_COOKIE, SESSION_VALUE, VALID_USER } from "@/lib/auth";

export default async function DashboardLayout({ children }) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE)?.value;

  // Extra guard on top of middleware.
  if (session !== SESSION_VALUE) {
    redirect("/login");
  }

  const user = { name: VALID_USER.name, code: VALID_USER.code };

  return <DashboardShell user={user}>{children}</DashboardShell>;
}
