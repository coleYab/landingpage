"use client";
import React, { useCallback, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  ClipboardList,
  ExternalLink,
  GraduationCap,
  LogOut,
  Package,
  PoundSterling,
  RefreshCw,
  ShoppingBag,
  Users,
} from "lucide-react";
import { toast } from "react-toastify";
import logo from "@/assets/img/logo/logo-white.png";
import logosmall from "@/assets/img/logo/logo-small.png";
import AdminLoginCard from "./AdminLoginCard";
import AdminOrdersTab from "./AdminOrdersTab";
import AdminProductsTab from "./AdminProductsTab";
import AdminCoursesTab from "./AdminCoursesTab";

export default function AdminPortalClient({
  initialSession = null,
  authConfigured = true,
  initialStats = null,
  initialOrders = [],
  initialBookings = [],
  initialProducts = [],
  initialCourses = [],
  initialStorageFiles = [],
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState(initialSession);
  const [activeTab, setActiveTab] = useState("orders"); // "orders" | "products" | "courses"
  const [stats, setStats] = useState(initialStats);
  const [orders, setOrders] = useState(initialOrders);
  const [bookings, setBookings] = useState(initialBookings);
  const [products, setProducts] = useState(initialProducts);
  const [courses, setCourses] = useState(initialCourses);
  const [storageFiles, setStorageFiles] = useState(initialStorageFiles);
  const [refreshing, setRefreshing] = useState(false);

  const loadAllAdminData = useCallback(async () => {
    setRefreshing(true);
    try {
      const [ovRes, ordRes, prodRes, crsRes] = await Promise.all([
        fetch("/api/admin/overview", { cache: "no-store" }),
        fetch("/api/admin/orders", { cache: "no-store" }),
        fetch("/api/admin/products", { cache: "no-store" }),
        fetch("/api/admin/courses", { cache: "no-store" }),
      ]);

      if ([ovRes, ordRes, prodRes, crsRes].some((r) => r.status === 401)) {
        setSession(null);
        return;
      }

      const [ovData, ordData, prodData, crsData] = await Promise.all([
        ovRes.json(),
        ordRes.json(),
        prodRes.json(),
        crsRes.json(),
      ]);

      if (ovData.success) {
        setStats(ovData.stats);
        setStorageFiles(ovData.storageFiles || []);
      }
      if (ordData.success) {
        setOrders(ordData.orders || []);
        setBookings(ordData.bookings || []);
      }
      if (prodData.success) setProducts(prodData.products || []);
      if (crsData.success) setCourses(crsData.courses || []);
    } catch {
      toast.error("Failed to refresh admin data.");
    } finally {
      setRefreshing(false);
    }
  }, []);

  const handleLoginSuccess = async (user) => {
    setSession(user);
    toast.success(`Signed in as ${user.email}`);
    await loadAllAdminData();
    if (pathname === "/admin/login") {
      router.replace("/admin");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" }).catch(() => {});
    setSession(null);
    setOrders([]);
    setBookings([]);
    setProducts([]);
    setCourses([]);
    setStats(null);
    toast.info("Signed out of Admin Portal.");
  };

  const handleUpdateOrderStatus = async (id, paymentStatus) => {
    const res = await fetch(`/api/admin/orders/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentStatus }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      toast.error(data.error || "Unable to update order status.");
      return;
    }
    toast.success(`Order status updated to ${paymentStatus}.`);
    await loadAllAdminData();
  };

  const handleCreateProduct = async (payload) => {
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || "Failed to create product.");
    }
    toast.success(`Added product: ${data.product.title}`);
    await loadAllAdminData();
  };

  const handleUpdateProduct = async (id, payload) => {
    const res = await fetch(`/api/admin/products/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || "Failed to update product.");
    }
    toast.success(`Updated product: ${data.product.title}`);
    await loadAllAdminData();
  };

  const handleDeleteProduct = async (id) => {
    const res = await fetch(`/api/admin/products/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      toast.error(data.error || "Failed to delete product.");
      return;
    }
    toast.success(`Deleted product: ${data.deleted?.title || id}`);
    await loadAllAdminData();
  };

  const handleCreateCourse = async (payload) => {
    const res = await fetch("/api/admin/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || "Failed to create course.");
    }
    toast.success(`Added course: ${data.course.title}`);
    await loadAllAdminData();
  };

  const handleUpdateCourse = async (id, payload) => {
    const res = await fetch(`/api/admin/courses/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || "Failed to update course.");
    }
    toast.success(`Updated course: ${data.course.title}`);
    await loadAllAdminData();
  };

  const handleDeleteCourse = async (id) => {
    const res = await fetch(`/api/admin/courses/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      toast.error(data.error || "Failed to delete course.");
      return;
    }
    toast.success(`Deleted course: ${data.deleted?.title || id}`);
    await loadAllAdminData();
  };

  if (!session) {
    return (
      <AdminLoginCard
        configured={authConfigured}
        onSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <div style={{ backgroundColor: "#f5f8f7", minHeight: "100vh" }}>
      {/* Top Admin Bar */}
      <header
        className="sticky-top border-bottom"
        style={{
          backgroundColor: "#ffffff",
          borderColor: "#dfe9e5",
          zIndex: 1030,
        }}
      >
        <div className="container py-2 py-md-3 d-flex align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center">
            <Link href="/" className="d-inline-flex align-items-center">
              <Image
                src={logo}
                alt="Axonova Consulting"
                className="d-none d-md-block"
                style={{ height: "32px", width: "auto", objectFit: "contain" }}
              />
              <Image
                src={logosmall}
                alt="Axonova Consulting"
                className="d-md-none"
                style={{ height: "30px", width: "auto", maxWidth: "56px", objectFit: "contain" }}
              />
            </Link>
          </div>

          <div className="d-flex align-items-center gap-2">
            <span
              className="small fw-semibold px-3 py-1 rounded-pill d-none d-md-inline-block"
              style={{ backgroundColor: "#eef5f2", color: "#0b3937" }}
            >
              {session.email}
            </span>
            <button
              type="button"
              onClick={loadAllAdminData}
              disabled={refreshing}
              className="btn btn-sm fw-semibold rounded-pill px-3 py-2 d-none d-md-inline-flex align-items-center gap-1"
              style={{ border: "1px solid #cfe0db", color: "#0b3937", backgroundColor: "#ffffff" }}
            >
              <RefreshCw size={14} /> Refresh
            </button>
            <Link
              href="/shop"
              target="_blank"
              className="btn btn-sm fw-semibold rounded-pill px-3 py-2 d-none d-md-inline-flex align-items-center gap-1"
              style={{ border: "1px solid #cfe0db", color: "#0b3937", backgroundColor: "#ffffff" }}
            >
              Shop <ExternalLink size={13} />
            </Link>
            <Link
              href="/academy"
              target="_blank"
              className="btn btn-sm fw-semibold rounded-pill px-3 py-2 d-none d-md-inline-flex align-items-center gap-1"
              style={{ border: "1px solid #cfe0db", color: "#0b3937", backgroundColor: "#ffffff" }}
            >
              Academy <ExternalLink size={13} />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-sm fw-bold rounded-pill px-3 py-2 d-inline-flex align-items-center gap-1"
              style={{
                backgroundColor: "#fef2f2",
                color: "#b91c1c",
                border: "1px solid #fecaca",
                whiteSpace: "nowrap",
              }}
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="container py-4">
        {/* Executive KPI Cards */}
        <div className="row g-3 mb-4">
          <div className="col-sm-6 col-xl-3">
            <div
              className="p-4 rounded-4 h-100"
              style={{
                background: "linear-gradient(135deg, #072826 0%, #0b3937 100%)",
                color: "#ffffff",
                boxShadow: "0 14px 32px rgba(11, 57, 55, 0.14)",
              }}
            >
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="small fw-semibold" style={{ color: "#bde0d8" }}>
                  Total Revenue (GBP)
                </span>
                <PoundSterling size={18} style={{ color: "#a9fa60" }} />
              </div>
              <div className="h2 fw-bold mb-1" style={{ color: "#a9fa60" }}>
                &pound;{(stats?.totalRevenueGbp ?? 0).toFixed(2)}
              </div>
              <div className="small" style={{ color: "#cfe5df" }}>
                {stats?.paidOrdersCount ?? 0} paid shop orders &bull;{" "}
                {stats?.paidBookingsCount ?? 0} paid sessions
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div
              className="p-4 rounded-4 bg-white border shadow-sm h-100"
              style={{ borderColor: "#dce8e4" }}
            >
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="small fw-semibold text-muted">
                  Items Purchased
                </span>
                <ShoppingBag size={18} style={{ color: "#0b3937" }} />
              </div>
              <div className="h2 fw-bold mb-1" style={{ color: "#0b3937" }}>
                {stats?.totalUnitsSold ?? 0}
              </div>
              <div className="small text-muted">
                Across {stats?.ordersCount ?? orders.length} total orders &amp;{" "}
                {stats?.bookingsCount ?? bookings.length} bookings
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div
              className="p-4 rounded-4 bg-white border shadow-sm h-100"
              style={{ borderColor: "#dce8e4" }}
            >
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="small fw-semibold text-muted">
                  Digital Shop Catalog
                </span>
                <Package size={18} style={{ color: "#0b3937" }} />
              </div>
              <div className="h2 fw-bold mb-1" style={{ color: "#0b3937" }}>
                {stats?.activeProductsCount ?? products.length}{" "}
                <span className="h6 text-muted fw-normal">
                  / {stats?.productsCount ?? products.length}
                </span>
              </div>
              <div className="small text-muted">Active published resources</div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div
              className="p-4 rounded-4 bg-white border shadow-sm h-100"
              style={{ borderColor: "#dce8e4" }}
            >
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="small fw-semibold text-muted">
                  AI Academy &amp; Leads
                </span>
                <GraduationCap size={18} style={{ color: "#0b3937" }} />
              </div>
              <div className="h2 fw-bold mb-1" style={{ color: "#0b3937" }}>
                {stats?.activeCoursesCount ?? courses.length}{" "}
                <span className="h6 text-muted fw-normal">courses</span>
              </div>
              <div className="small text-muted">
                <Users size={12} className="me-1" />
                {stats?.confirmedSubscribersCount ?? 0} subscribers &bull;{" "}
                {stats?.assessmentsCount ?? 0} assessments
              </div>
            </div>
          </div>
        </div>

        {/* Primary Navigation Tabs (Mobile: same line, inactive icon-only / active shows title) */}
        <div
          className="d-flex d-md-inline-flex flex-nowrap align-items-center gap-1 p-1 rounded-3 mb-4"
          style={{
            backgroundColor: "#e6efec",
            border: "1px solid #d5e3de",
          }}
        >
          {[
            {
              id: "orders",
              label: "What Was Bought",
              count: orders.length + bookings.length,
              icon: ClipboardList,
            },
            {
              id: "products",
              label: "Shop Products",
              count: products.length,
              icon: Package,
            },
            {
              id: "courses",
              label: "Academy Courses",
              count: courses.length,
              icon: GraduationCap,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-label={`${tab.label} (${tab.count})`}
                title={`${tab.label} (${tab.count})`}
                aria-expanded={active}
                className={`btn btn-sm border-0 fw-bold d-inline-flex align-items-center justify-content-center gap-2 ${
                  active ? "flex-grow-1 flex-md-grow-0 px-3" : "flex-shrink-0 px-2 px-md-3"
                }`}
                style={{
                  height: "38px",
                  minWidth: active ? "0" : "44px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  whiteSpace: "nowrap",
                  transition: "none",
                  ...(active
                    ? {
                        backgroundColor: "#0b3937",
                        color: "#a9fa60",
                        boxShadow: "0 3px 10px rgba(11, 57, 55, 0.16)",
                      }
                    : {
                        backgroundColor: "transparent",
                        color: "#2c4c46",
                      }),
                }}
              >
                <Icon size={16} className="flex-shrink-0" />
                <span className={active ? "d-inline text-truncate" : "d-none d-md-inline"}>
                  {tab.label}
                </span>
                <span
                  className={`${
                    active ? "d-inline-block" : "d-none d-md-inline-block"
                  } px-2 py-0 rounded-pill flex-shrink-0`}
                  style={{
                    fontSize: "11px",
                    backgroundColor: active ? "rgba(169, 250, 96, 0.18)" : "#ffffff",
                    color: active ? "#a9fa60" : "#3a5a54",
                  }}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        {activeTab === "orders" && (
          <AdminOrdersTab
            orders={orders}
            bookings={bookings}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}

        {activeTab === "products" && (
          <AdminProductsTab
            products={products}
            productSales={stats?.productSales || {}}
            storageFiles={storageFiles}
            onCreateProduct={handleCreateProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        )}

        {activeTab === "courses" && (
          <AdminCoursesTab
            courses={courses}
            onCreateCourse={handleCreateCourse}
            onUpdateCourse={handleUpdateCourse}
            onDeleteCourse={handleDeleteCourse}
          />
        )}
      </main>
    </div>
  );
}
