"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, ShoppingBag, Trash2, Lock, Plus, Minus, ArrowRight, Tag, FileText } from "lucide-react";
import { useAppContext } from "@/context/ContextProvider";
import { trackShopCheckout } from "@/lib/analytics";
import { toast } from "react-toastify";

export default function CartDrawer() {
  const pathname = usePathname();
  const {
    basketItems,
    totalCount,
    subtotalGbp,
    isCartOpen,
    setIsCartOpen,
    promoCode,
    setPromoCode,
    removeFromBasket,
    updateItemLicense,
    updateItemQuantity,
  } = useAppContext();

  const [checkingOut, setCheckingOut] = useState(false);
  const [digitalSupplyConsent, setDigitalSupplyConsent] = useState(false);
  const itemsScrollRef = useRef(null);

  useEffect(() => {
    const isLocked = isCartOpen && !pathname?.startsWith("/admin");
    if (!isLocked) return undefined;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;
    const lockedPath = window.location.pathname;

    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevHtmlOverscroll = htmlEl.style.overscrollBehavior;
    const prevHtmlScrollBehavior = htmlEl.style.scrollBehavior;
    const prevBodyPosition = bodyEl.style.position;
    const prevBodyTop = bodyEl.style.top;
    const prevBodyLeft = bodyEl.style.left;
    const prevBodyRight = bodyEl.style.right;
    const prevBodyWidth = bodyEl.style.width;
    const prevBodyOverflow = bodyEl.style.overflow;
    const prevBodyPaddingRight = bodyEl.style.paddingRight;
    const prevBodyOverscroll = bodyEl.style.overscrollBehavior;

    const scrollbarWidth = window.innerWidth - htmlEl.clientWidth;
    if (scrollbarWidth > 0) {
      const currentPaddingRight = parseFloat(window.getComputedStyle(bodyEl).paddingRight || "0");
      bodyEl.style.paddingRight = `${currentPaddingRight + scrollbarWidth}px`;
    }

    htmlEl.style.overflow = "hidden";
    htmlEl.style.overscrollBehavior = "none";
    bodyEl.style.position = "fixed";
    bodyEl.style.top = `-${scrollY}px`;
    bodyEl.style.left = `-${scrollX}px`;
    bodyEl.style.right = "0";
    bodyEl.style.width = "100%";
    bodyEl.style.overflow = "hidden";
    bodyEl.style.overscrollBehavior = "none";

    const handleWheel = (event) => {
      const itemsEl = itemsScrollRef.current;
      if (!itemsEl || !itemsEl.contains(event.target)) {
        event.preventDefault();
        return;
      }
      const { scrollTop, scrollHeight, clientHeight } = itemsEl;
      if (scrollHeight <= clientHeight + 1) {
        event.preventDefault();
        return;
      }
      const atTop = scrollTop <= 0 && event.deltaY < 0;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 1 && event.deltaY > 0;
      if (atTop || atBottom) {
        event.preventDefault();
      }
    };

    const handleTouchMove = (event) => {
      const itemsEl = itemsScrollRef.current;
      if (!itemsEl || !itemsEl.contains(event.target) || itemsEl.scrollHeight <= itemsEl.clientHeight + 1) {
        event.preventDefault();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsCartOpen(false);
      }
    };

    document.addEventListener("wheel", handleWheel, { passive: false, capture: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: false, capture: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("wheel", handleWheel, { capture: true });
      document.removeEventListener("touchmove", handleTouchMove, { capture: true });
      window.removeEventListener("keydown", handleKeyDown);

      htmlEl.style.overflow = prevHtmlOverflow;
      htmlEl.style.overscrollBehavior = prevHtmlOverscroll;
      bodyEl.style.position = prevBodyPosition;
      bodyEl.style.top = prevBodyTop;
      bodyEl.style.left = prevBodyLeft;
      bodyEl.style.right = prevBodyRight;
      bodyEl.style.width = prevBodyWidth;
      bodyEl.style.overflow = prevBodyOverflow;
      bodyEl.style.paddingRight = prevBodyPaddingRight;
      bodyEl.style.overscrollBehavior = prevBodyOverscroll;

      if (window.location.pathname === lockedPath) {
        htmlEl.style.scrollBehavior = "auto";
        window.scrollTo(scrollX, scrollY);
        htmlEl.style.scrollBehavior = prevHtmlScrollBehavior;
      }
    };
  }, [isCartOpen, pathname, setIsCartOpen]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  if (!isCartOpen) {
    const showFab = pathname?.startsWith("/shop") || totalCount > 0;
    if (!showFab) {
      return null;
    }

    return (
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        aria-label={`Open shopping cart (${totalCount} items)`}
        title="Open Cart"
        className="axonova-cart-fab d-inline-flex align-items-center justify-content-center"
        style={{
          borderRadius: "50%",
          backgroundColor: "#0b3937",
          color: "#a9fa60",
          border: "1.5px solid rgba(169, 250, 96, 0.75)",
          boxShadow: "0 12px 30px rgba(11, 57, 55, 0.32)",
          cursor: "pointer",
          zIndex: 1045,
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
        }}
      >
        <ShoppingBag size={22} />
        {totalCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: "-5px",
              right: "-5px",
              minWidth: "22px",
              height: "22px",
              borderRadius: "999px",
              backgroundColor: "#a9fa60",
              color: "#0b3937",
              fontSize: "12px",
              fontWeight: 800,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 6px",
              border: "2px solid #ffffff",
              boxShadow: "0 2px 6px rgba(11, 57, 55, 0.25)",
            }}
          >
            {totalCount}
          </span>
        )}
      </button>
    );
  }

  const handleCheckout = async () => {
    if (!basketItems.length || checkingOut) return;
    if (!digitalSupplyConsent) {
      toast.error("Please tick the confirmation box to continue.");
      return;
    }
    setCheckingOut(true);

    trackShopCheckout({
      items: basketItems,
      totalGbp: subtotalGbp,
    });

    try {
      const res = await fetch("/api/shop/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: basketItems.map((i) => ({
            slug: i.slug,
            license: i.license,
            quantity: i.quantity,
          })),
          promoCode: promoCode.trim() || undefined,
          digitalSupplyConsent: true,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        toast.error(
          data.error || "Checkout is temporarily unavailable. Please try again shortly."
        );
        setCheckingOut(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      toast.error("Unable to reach checkout server. Please try again.");
      setCheckingOut(false);
    }
  };

  return (
    <>
      <div
        onClick={() => setIsCartOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(11, 57, 55, 0.45)",
          backdropFilter: "blur(3px)",
          zIndex: 1049,
          overscrollBehavior: "contain",
          touchAction: "none",
        }}
      />

      <aside
        aria-label="Shopping cart"
        style={{
          position: "fixed",
          top: 0,
          bottom: 0,
          right: 0,
          width: "min(440px, 100vw)",
          backgroundColor: "#ffffff",
          zIndex: 1050,
          display: "flex",
          flexDirection: "column",
          boxShadow: "-12px 0 36px rgba(11, 57, 55, 0.2)",
          overscrollBehavior: "contain",
        }}
      >
        <div
          className="d-flex align-items-center justify-content-between px-4 py-3"
          style={{
            background: "linear-gradient(135deg, #072826 0%, #0b3937 65%, #124d4a 100%)",
            color: "#ffffff",
            borderBottom: "1px solid rgba(169, 250, 96, 0.2)",
          }}
        >
          <div className="d-flex align-items-center gap-3">
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-circle"
              style={{
                width: "36px",
                height: "36px",
                backgroundColor: "rgba(169, 250, 96, 0.16)",
                color: "#a9fa60",
              }}
            >
              <ShoppingBag size={18} />
            </span>
            <div>
              <h5 className="mb-0 fw-bold" style={{ color: "#ffffff", fontSize: "16.5px" }}>
                Your Cart
              </h5>
              <div style={{ fontSize: "11.5px", color: "#b9dad3" }}>
                {totalCount} {totalCount === 1 ? "item" : "items"} &bull; Instant digital delivery
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="d-inline-flex align-items-center justify-content-center rounded-circle"
            style={{
              width: "34px",
              height: "34px",
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.16)",
              color: "#ffffff",
              cursor: "pointer",
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div
          ref={itemsScrollRef}
          className="flex-grow-1 overflow-auto px-4 py-3"
          style={{ backgroundColor: "#f9fbfa", minHeight: 0, overscrollBehavior: "contain" }}
        >
          {basketItems.length === 0 ? (
            <div className="text-center py-5">
              <div
                className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                style={{
                  width: "68px",
                  height: "68px",
                  backgroundColor: "#eef5f2",
                  color: "#4a6c66",
                }}
              >
                <ShoppingBag size={30} />
              </div>
              <h6 className="fw-bold" style={{ color: "#0b3937" }}>
                Your cart is currently empty
              </h6>
              <p className="text-muted small mb-4">
                Browse Prompt Libraries, Toolkits, Playbooks, Handbooks &amp; Frameworks for instant download.
              </p>
              <Link
                href="/shop"
                onClick={() => setIsCartOpen(false)}
                className="btn fw-bold rounded-pill px-4 py-2"
                style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
              >
                Explore Digital Shop
              </Link>
            </div>
          ) : (
            <div className="d-flex flex-column gap-3">
              {basketItems.map((item) => (
                <div
                  key={`${item.slug}-${item.license}`}
                  className="p-3 rounded-4 bg-white"
                  style={{
                    border: "1px solid #dfeae6",
                    boxShadow: "0 4px 16px rgba(11, 57, 55, 0.05)",
                  }}
                >
                  <div className="d-flex align-items-start gap-3">
                    {/* Mini Axonova Artwork Cover Badge */}
                    <Link
                      href={`/shop/${item.slug}`}
                      onClick={() => setIsCartOpen(false)}
                      className="flex-shrink-0 text-decoration-none position-relative overflow-hidden d-flex flex-column justify-content-between p-2"
                      style={{
                        width: "52px",
                        height: "62px",
                        borderRadius: "10px",
                        background: "linear-gradient(145deg, #072624 0%, #0b3937 65%, #165550 100%)",
                        border: "1px solid #16514d",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          right: "-10px",
                          bottom: "-10px",
                          width: "28px",
                          height: "28px",
                          borderRadius: "6px",
                          backgroundColor: "#a9fa60",
                          transform: "rotate(24deg)",
                          opacity: 0.9,
                        }}
                      />
                      <span
                        className="fw-bold position-relative z-1"
                        style={{ fontSize: "8px", color: "#a9fa60", letterSpacing: "0.6px" }}
                      >
                        AXONOVA
                      </span>
                      <FileText
                        size={15}
                        className="position-relative z-1"
                        style={{ color: "#ffffff" }}
                      />
                    </Link>

                    <div className="flex-grow-1 min-w-0">
                      <div className="d-flex justify-content-between align-items-start gap-2">
                        <Link
                          href={`/shop/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="fw-bold text-decoration-none"
                          style={{
                            color: "#0b3937",
                            fontSize: "14.5px",
                            lineHeight: 1.3,
                          }}
                        >
                          {item.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromBasket(item.slug, item.license)}
                          aria-label={`Remove ${item.title}`}
                          className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                          style={{
                            width: "28px",
                            height: "28px",
                            backgroundColor: "#fef2f2",
                            color: "#dc2626",
                            border: "1px solid #fee2e2",
                            cursor: "pointer",
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      <div className="d-flex align-items-center justify-content-between gap-2 mt-2">
                        <span
                          className="px-2 py-1 rounded-pill fw-medium"
                          style={{
                            backgroundColor: "#f0f6f4",
                            color: "#43605b",
                            fontSize: "11px",
                          }}
                        >
                          {item.format} &bull; {item.functionArea}
                        </span>
                        <div className="text-end">
                          <span
                            className="fw-bold"
                            style={{ color: "#0b3937", fontSize: "16px" }}
                          >
                            &pound;{item.lineTotalGbp}
                          </span>
                          {item.quantity > 1 && (
                            <div style={{ fontSize: "10.5px", color: "#5d7772" }}>
                              &pound;{item.unitPriceGbp} each
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sleek Pill Licence Switcher & Stepper Row */}
                  <div
                    className="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3 pt-2"
                    style={{ borderTop: "1px dashed #e3ede9" }}
                  >
                    <div
                      className="d-inline-flex p-1 rounded-pill"
                      role="group"
                      aria-label={`Licence tier for ${item.title}`}
                      style={{ backgroundColor: "#eef4f2" }}
                    >
                      <button
                        type="button"
                        onClick={() => updateItemLicense(item.slug, item.license, "individual")}
                        className="rounded-pill px-3 py-1 fw-semibold border-0"
                        style={
                          item.license === "individual"
                            ? {
                                backgroundColor: "#0b3937",
                                color: "#a9fa60",
                                fontSize: "11.5px",
                                boxShadow: "0 2px 6px rgba(11,57,55,0.2)",
                                cursor: "pointer",
                              }
                            : {
                                backgroundColor: "transparent",
                                color: "#3d5752",
                                fontSize: "11.5px",
                                cursor: "pointer",
                              }
                        }
                      >
                        Individual
                      </button>
                      <button
                        type="button"
                        onClick={() => updateItemLicense(item.slug, item.license, "team")}
                        className="rounded-pill px-3 py-1 fw-semibold border-0"
                        style={
                          item.license === "team"
                            ? {
                                backgroundColor: "#0b3937",
                                color: "#a9fa60",
                                fontSize: "11.5px",
                                boxShadow: "0 2px 6px rgba(11,57,55,0.2)",
                                cursor: "pointer",
                              }
                            : {
                                backgroundColor: "transparent",
                                color: "#3d5752",
                                fontSize: "11.5px",
                                cursor: "pointer",
                              }
                        }
                      >
                        Team (15 Staff)
                      </button>
                    </div>

                    <div
                      className="d-inline-flex align-items-center rounded-pill px-1"
                      style={{
                        backgroundColor: "#f4f8f6",
                        border: "1px solid #d7e4e0",
                        height: "32px",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => updateItemQuantity(item.slug, item.license, -1)}
                        aria-label="Decrease quantity"
                        className="d-inline-flex align-items-center justify-content-center border-0 bg-transparent px-2"
                        style={{ color: "#0b3937", cursor: "pointer" }}
                      >
                        <Minus size={12} />
                      </button>
                      <span
                        className="px-2 fw-bold"
                        style={{ fontSize: "12.5px", color: "#0b3937", minWidth: "24px", textAlign: "center" }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateItemQuantity(item.slug, item.license, 1)}
                        aria-label="Increase quantity"
                        className="d-inline-flex align-items-center justify-content-center border-0 bg-transparent px-2"
                        style={{ color: "#0b3937", cursor: "pointer" }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {basketItems.length > 0 && (
          <div
            className="px-4 py-3"
            style={{
              backgroundColor: "#f3f7f5",
              borderTop: "1px solid #dde9e5",
              boxShadow: "0 -10px 28px rgba(11, 57, 55, 0.06)",
            }}
          >
            {/* Promo / Corporate Code Pill Input */}
            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <label
                  htmlFor="drawer-promo-code"
                  className="small fw-semibold mb-0"
                  style={{ color: "#354f4a", fontSize: "12px" }}
                >
                  Promo / Corporate Code
                </label>
                <span
                  className="px-2 py-0 rounded-pill"
                  style={{
                    backgroundColor: "#e6efec",
                    color: "#4d6862",
                    fontSize: "10.5px",
                    fontWeight: 600,
                  }}
                >
                  Applied at Stripe
                </span>
              </div>
              <div
                className="d-flex align-items-center gap-2 px-3 rounded-3 bg-white"
                style={{
                  border: "1px solid #d2e1dc",
                  height: "40px",
                }}
              >
                <Tag size={14} style={{ color: "#5f7a74", flexShrink: 0 }} />
                <input
                  id="drawer-promo-code"
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter promo code (optional)"
                  className="border-0 bg-transparent w-100"
                  style={{ fontSize: "13px", color: "#0b3937", outline: "none" }}
                />
              </div>
            </div>

            {/* Structured Order Totals Card */}
            <div
              className="p-3 rounded-4 bg-white mb-3"
              style={{
                border: "1px solid #dce8e4",
                boxShadow: "0 2px 10px rgba(11, 57, 55, 0.03)",
              }}
            >
              <div className="d-flex justify-content-between small mb-2" style={{ color: "#56706b" }}>
                <span>Subtotal</span>
                <span className="fw-semibold" style={{ color: "#0b3937" }}>
                  &pound;{subtotalGbp.toFixed(2)}
                </span>
              </div>
              <div className="d-flex justify-content-between small mb-2" style={{ color: "#56706b" }}>
                <span>UK VAT / B2B Tax ID</span>
                <span>Calculated at Stripe</span>
              </div>
              <div
                className="d-flex justify-content-between align-items-baseline pt-2 mt-2"
                style={{ borderTop: "1px dashed #dfebe7" }}
              >
                <span className="fw-bold" style={{ color: "#0b3937", fontSize: "14.5px" }}>
                  Total
                </span>
                <span className="fw-bold mb-0" style={{ color: "#0b3937", fontSize: "20px" }}>
                  &pound;{subtotalGbp.toFixed(2)}{" "}
                  <span style={{ fontSize: "13px", fontWeight: 700, color: "#4d6963" }}>GBP</span>
                </span>
              </div>
            </div>

            <label
              className="d-flex align-items-start gap-2 mb-3"
              style={{
                fontSize: "11.5px",
                lineHeight: 1.45,
                color: "#3d5551",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={digitalSupplyConsent}
                onChange={(e) => setDigitalSupplyConsent(e.target.checked)}
                style={{
                  marginTop: "2px",
                  accentColor: "#0b3937",
                  flexShrink: 0,
                  cursor: "pointer",
                }}
              />
              <span>
                I want immediate access to my download and agree to the{" "}
                <Link href="/terms" style={{ color: "#0b3937", textDecoration: "underline" }}>
                  Terms
                </Link>{" "}
                &amp;{" "}
                <Link href="/privacy-policy" style={{ color: "#0b3937", textDecoration: "underline" }}>
                  Privacy Policy
                </Link>
                {" "}(14-day cancellation ends once downloaded, except for faulty files).
              </span>
            </label>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={checkingOut || !digitalSupplyConsent}
              className="btn w-100 fw-bold d-flex align-items-center justify-content-center gap-2"
              style={
                !digitalSupplyConsent
                  ? {
                      background: "#dce7e4",
                      color: "#6b807b",
                      borderRadius: "14px",
                      height: "50px",
                      fontSize: "15px",
                      cursor: "not-allowed",
                      boxShadow: "none",
                    }
                  : {
                      background: "linear-gradient(135deg, #a9fa60 0%, #93ee40 100%)",
                      color: "#0b3937",
                      borderRadius: "14px",
                      height: "50px",
                      fontSize: "15px",
                      boxShadow: "0 10px 24px rgba(138, 224, 62, 0.34)",
                    }
              }
            >
              {checkingOut ? (
                "Redirecting to Stripe..."
              ) : (
                <>
                  Secure Checkout with Stripe <ArrowRight size={17} />
                </>
              )}
            </button>

            <div className="d-flex justify-content-center gap-2 mt-3 mb-2 flex-wrap">
              {["VISA", "Mastercard", "Apple Pay", "Google Pay"].map((badge) => (
                <span
                  key={badge}
                  className="px-2 py-1 rounded-2 bg-white fw-semibold"
                  style={{
                    fontSize: "10.5px",
                    color: "#3d5551",
                    border: "1px solid #d8e5e1",
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="text-center text-muted" style={{ fontSize: "11px" }}>
              <Lock size={11} className="me-1" />
              Instant email delivery &amp; UK VAT receipt
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
