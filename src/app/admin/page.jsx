import { redirect } from "next/navigation";
import AdminPortalClient from "@/components/admin/AdminPortalClient";
import { getAdminConfig, getAdminSessionFromCookies } from "@/lib/admin-auth";
import {
  getAdminDashboardStats,
  getAllBookings,
  getAllCourses,
  getAllOrders,
  getAllProducts,
  listAvailableProductStorageFiles,
} from "@/lib/persistence";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Portal",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const config = getAdminConfig();
  const session = await getAdminSessionFromCookies();

  if (!session) {
    redirect("/admin/login");
  }

  const [stats, orders, bookings, products, courses, storageFiles] =
    await Promise.all([
      getAdminDashboardStats(),
      getAllOrders(),
      getAllBookings(),
      getAllProducts({ includeInactive: true }),
      getAllCourses({ includeInactive: true }),
      listAvailableProductStorageFiles(),
    ]);

  return (
    <AdminPortalClient
      initialSession={{ email: session.email, role: session.role }}
      authConfigured={config.configured}
      initialStats={stats}
      initialOrders={orders}
      initialBookings={bookings}
      initialProducts={products}
      initialCourses={courses}
      initialStorageFiles={storageFiles}
    />
  );
}
