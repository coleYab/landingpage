"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import { useAppContext } from "@/context/ContextProvider";
import { trackShopPurchase } from "@/lib/analytics";
import { ArrowRight, CheckCircle2, Download, FileText, AlertCircle } from "lucide-react";

export default function ShopSuccessClient() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { clearBasket } = useAppContext();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!sessionId) {
      setError("We couldn't find an order reference in this link. Please check your confirmation email.");
      setLoading(false);
      return;
    }

    let cancelled = false;
    async function loadSession() {
      try {
        const res = await fetch(
          `/api/shop/session?session_id=${encodeURIComponent(sessionId)}`
        );
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok || !data.success) {
          setError(data.error || "Unable to verify payment session.");
        } else {
          setOrder(data.order);
          clearBasket();
          trackShopPurchase({
            orderNumber: data.order.orderNumber,
            totalGbp: data.order.totalPence / 100,
            items: (data.order.items || []).map((i) => ({
              item_id: `${i.slug}-${i.license}`,
              item_name: i.title,
              item_variant: i.license,
              price: i.unitPricePence / 100,
              quantity: i.quantity,
            })),
          });
        }
      } catch {
        if (!cancelled) {
          setError("Network error while verifying order.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadSession();
    return () => {
      cancelled = true;
    };
  }, [sessionId, clearBasket]);

  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "125px", backgroundColor: "#f7faf9", minHeight: "82vh" }}>
        <div className="container py-5">
          <div className="mx-auto bg-white rounded-4 shadow-sm p-4 p-md-5 border" style={{ maxWidth: "740px" }}>
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-success mb-3" role="status" />
                <h5 className="fw-bold" style={{ color: "#0b3937" }}>
                  Verifying your Stripe payment &amp; preparing secure downloads...
                </h5>
              </div>
            ) : error ? (
              <div className="text-center py-4">
                <AlertCircle size={46} className="text-danger mb-3" />
                <h1 className="h3 fw-bold mb-2" style={{ color: "#0b3937" }}>
                  Could Not Verify Order
                </h1>
                <p className="text-muted mb-4">{error}</p>
                <Link
                  href="/shop"
                  className="btn fw-bold rounded-pill px-4"
                  style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
                >
                  Return to Digital Shop
                </Link>
              </div>
            ) : (
              <>
                <div className="text-center mb-4">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: "64px",
                      height: "64px",
                      backgroundColor: "#a9fa60",
                      color: "#0b3937",
                    }}
                  >
                    <CheckCircle2 size={34} />
                  </div>
                  <h1 className="h2 fw-bold mb-2" style={{ color: "#0b3937" }}>
                    Payment Confirmed &mdash; Thank You!
                  </h1>
                  <div
                    className="d-inline-block px-3 py-2 rounded-3 small"
                    style={{ backgroundColor: "#f0f5f3", color: "#2d4843" }}
                  >
                    Order <strong>#{order.orderNumber}</strong> &bull; Paid{" "}
                    <strong>&pound;{(order.totalPence / 100).toFixed(2)}</strong> via{" "}
                    {order.paymentMethodLabel || "Stripe"} &bull; Email sent to{" "}
                    <strong>{order.customerEmail}</strong>
                  </div>
                </div>

                {/* Instant Download Cards matching 13-shop-checkout-and-success-page.jpg */}
                <div className="d-flex flex-column gap-3 mb-4">
                  {(order.items || []).map((item, idx) => (
                    <div
                      key={`${item.slug}-${idx}`}
                      className="p-3 rounded-3 border d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3"
                      style={{ borderColor: "#dce6e3", backgroundColor: "#fbfdfc" }}
                    >
                      <div>
                        <div className="fw-bold" style={{ color: "#0b3937" }}>
                          {item.title} ({item.license === "team" ? "Team Licence" : "Individual"})
                        </div>
                        <div className="small text-muted">
                          Valid for {order.maxDownloads} downloads / 72 hrs &bull;{" "}
                          {(item.fileFormats || []).join(", ")}
                        </div>
                      </div>
                      <a
                        href={`/api/shop/download/${order.downloadToken}?item=${idx}`}
                        className="btn fw-bold d-inline-flex align-items-center justify-content-center gap-2 text-nowrap"
                        style={{
                          backgroundColor: "#a9fa60",
                          color: "#0b3937",
                          borderRadius: "9px",
                          padding: "9px 18px",
                        }}
                      >
                        Download Now <Download size={15} />
                      </a>
                    </div>
                  ))}
                </div>

                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3 pt-3 border-top">
                  <a
                    href={`/api/shop/receipt/${order.downloadToken}`}
                    className="btn btn-outline-secondary d-inline-flex align-items-center gap-2 fw-semibold"
                  >
                    <FileText size={16} /> Download VAT Receipt (PDF)
                  </a>

                  <Link
                    href="/academy"
                    className="fw-bold text-decoration-none d-inline-flex align-items-center gap-1"
                    style={{ color: "#0b3937" }}
                  >
                    Explore Axonova AI Academy <ArrowRight size={15} />
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
      <FooterThree />
    </>
  );
}
