import { redirect } from "next/navigation";
import AdminPortalClient from "@/components/admin/AdminPortalClient";
import { getAdminConfig, getAdminSessionFromCookies } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const config = getAdminConfig();
  const session = await getAdminSessionFromCookies();

  if (session) {
    redirect("/admin");
  }

  return (
    <AdminPortalClient
      initialSession={null}
      authConfigured={config.configured}
    />
  );
}
