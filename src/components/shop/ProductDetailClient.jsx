"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import ProductCoverArtwork from "./ProductCoverArtwork";
import { useAppContext } from "@/context/ContextProvider";
import { trackShopCheckout } from "@/lib/analytics";
import { SHOP_PRODUCTS } from "@/data/shop-data";
import { ArrowRight, CheckCircle2, FileText, Lock, Star } from "lucide-react";
import { toast } from "react-toastify";

export default function ProductDetailClient({ product, relatedProducts = SHOP_PRODUCTS }) {
  const [license, setLicense] = useState("individual");
  const [buyingNow, setBuyingNow] = useState(false);
  const [digitalSupplyConsent, setDigitalSupplyConsent] = useState(false);
  const { addToBasket, registerCatalogProducts } = useAppContext();

  useEffect(() => {
    registerCatalogProducts?.([product, ...(relatedProducts || [])].filter(Boolean));
  }, [product, relatedProducts, registerCatalogProducts]);

  const activePrice =
    license === "team" ? product.teamPriceGbp : product.individualPriceGbp;

  const related = (relatedProducts || SHOP_PRODUCTS)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  const handleBuyNow = async () => {
    if (buyingNow) return;
    if (!digitalSupplyConsent) {
      toast.error("Please tick the confirmation box before buying now.");
      return;
    }
    setBuyingNow(true);

    trackShopCheckout({
      items: [
        {
          slug: product.slug,
          title: product.title,
          license,
          unitPriceGbp: activePrice,
          quantity: 1,
        },
      ],
      totalGbp: activePrice,
    });

    try {
      const res = await fetch("/api/shop/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [{ slug: product.slug, license, quantity: 1 }],
          digitalSupplyConsent: true,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        toast.error(
          data.error || "Checkout is temporarily unavailable. Please try again shortly."
        );
        setBuyingNow(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      toast.error("Unable to start Stripe Checkout.");
      setBuyingNow(false);
    }
  };

  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "80px", backgroundColor: "#f7faf9" }}>
        <div className="container pt-3 pb-5">
          {/* Breadcrumb matching 10-shop-product-detail-and-delivery.jpg */}
          <div className="small text-muted mb-3">
            <Link href="/shop" className="text-decoration-none text-muted">
              Shop
            </Link>{" "}
            / <span>{product.format}</span> /{" "}
            <span className="fw-semibold" style={{ color: "#0b3937" }}>
              {product.functionArea}
            </span>
          </div>

          <div className="bg-white rounded-4 shadow-sm p-4 p-md-5 mb-5 border">
            <div className="row g-5 align-items-start">
              {/* Left 3D Cover Display */}
              <div className="col-lg-5">
                <div
                  className="p-4 rounded-4"
                  style={{
                    backgroundColor: "#eef3f1",
                    boxShadow: "inset 0 2px 10px rgba(11,57,55,0.06)",
                  }}
                >
                  <div
                    style={{
                      transform: "perspective(900px) rotateY(-6deg)",
                      boxShadow: "14px 18px 34px rgba(11,57,55,0.22)",
                      borderRadius: "16px",
                    }}
                  >
                    <ProductCoverArtwork product={product} />
                  </div>
                </div>

                {/* Highlights */}
                {(product.highlights || []).length > 0 && (
                  <div className="mt-4">
                    <h6 className="fw-bold mb-3" style={{ color: "#0b3937" }}>
                      What Is Inside This Edition
                    </h6>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                      {(product.highlights || []).map((item, idx) => (
                        <li key={idx} className="d-flex align-items-start gap-2 small text-dark">
                          <CheckCircle2
                            size={16}
                            style={{ color: "#3f7a18", flexShrink: 0, marginTop: "2px" }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Right Details & License Selector */}
              <div className="col-lg-7">
                <h1 className="fw-bold mb-2" style={{ color: "#0b3937" }}>
                  {product.title}
                </h1>

                <div className="d-flex align-items-center gap-2 mb-3">
                  <div className="d-flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                  <strong className="small" style={{ color: "#0b3937" }}>
                    {Number(product.rating ?? 4.9).toFixed(1)}
                  </strong>
                  <span className="small text-muted">({product.reviewCount ?? 1} verified reviews)</span>
                </div>

                <p className="text-secondary mb-3" style={{ fontSize: "15.5px", lineHeight: 1.65 }}>
                  {product.shortDescription}
                </p>

                <div className="d-flex flex-wrap gap-2 mb-4">
                  {(product.fileFormats || ["Instant PDF"]).map((fmt) => (
                    <span
                      key={fmt}
                      className="badge rounded-pill px-3 py-2"
                      style={{
                        backgroundColor: "#eef4f2",
                        color: "#0b3937",
                        fontWeight: 600,
                      }}
                    >
                      <FileText size={12} className="me-1" />
                      {fmt}
                    </span>
                  ))}
                </div>

                {/* Individual vs Team Licence Selector */}
                <div className="d-flex flex-column gap-3 mb-4">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setLicense("individual")}
                    onKeyDown={(e) => e.key === "Enter" && setLicense("individual")}
                    className="p-3 rounded-3 border d-flex justify-content-between align-items-center"
                    style={
                      license === "individual"
                        ? {
                            borderColor: "#0b3937",
                            borderWidth: "2px",
                            backgroundColor: "#f7fbf9",
                            cursor: "pointer",
                          }
                        : { borderColor: "#d5e2de", cursor: "pointer" }
                    }
                  >
                    <div>
                      <div className="fw-bold" style={{ color: "#0b3937" }}>
                        Individual Licence &mdash; &pound;{product.individualPriceGbp}
                      </div>
                      <div className="small text-muted">
                        1 User &bull; Personal &amp; Role Use
                      </div>
                    </div>
                    <CheckCircle2
                      size={22}
                      style={{
                        color: license === "individual" ? "#3f7a18" : "#cfdcd8",
                      }}
                    />
                  </div>

                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setLicense("team")}
                    onKeyDown={(e) => e.key === "Enter" && setLicense("team")}
                    className="p-3 rounded-3 border d-flex justify-content-between align-items-center"
                    style={
                      license === "team"
                        ? {
                            borderColor: "#0b3937",
                            borderWidth: "2px",
                            backgroundColor: "#f7fbf9",
                            cursor: "pointer",
                          }
                        : { borderColor: "#d5e2de", cursor: "pointer" }
                    }
                  >
                    <div>
                      <div className="fw-bold" style={{ color: "#0b3937" }}>
                        Team Licence &mdash; &pound;{product.teamPriceGbp}
                      </div>
                      <div className="small text-muted">
                        Up to 15 Staff &bull; Internal Team Sharing &amp; B2B VAT Receipt
                      </div>
                    </div>
                    <CheckCircle2
                      size={22}
                      style={{
                        color: license === "team" ? "#3f7a18" : "#cfdcd8",
                      }}
                    />
                  </div>
                </div>

                {/* Live Sample Preview */}
                {(product.sampleTitle || product.sampleBody) && (
                  <div
                    className="p-3 rounded-3 mb-4"
                    style={{
                      backgroundColor: "#f1f5f4",
                      borderLeft: "4px solid #0b3937",
                    }}
                  >
                    {product.sampleTitle && (
                      <div className="fw-bold small mb-1" style={{ color: "#0b3937" }}>
                        Sample Excerpt: {product.sampleTitle}
                      </div>
                    )}
                    {product.sampleBody && (
                      <p className="small text-secondary mb-0" style={{ fontFamily: "monospace", lineHeight: 1.55 }}>
                        {product.sampleBody}
                      </p>
                    )}
                  </div>
                )}

                <label
                  className="d-flex align-items-start gap-2 mb-3 small"
                  style={{
                    color: "#3d5551",
                    fontSize: "12.5px",
                    lineHeight: 1.5,
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={digitalSupplyConsent}
                    onChange={(e) => setDigitalSupplyConsent(e.target.checked)}
                    style={{
                      marginTop: "3px",
                      accentColor: "#0b3937",
                      flexShrink: 0,
                      cursor: "pointer",
                    }}
                  />
                  <span>
                    I want immediate access to my download and agree to the{" "}
                    <Link href="/terms" className="text-decoration-underline" style={{ color: "#0b3937" }}>
                      Terms
                    </Link>{" "}
                    &amp;{" "}
                    <Link href="/privacy-policy" className="text-decoration-underline" style={{ color: "#0b3937" }}>
                      Privacy Policy
                    </Link>
                    {" "}(14-day cancellation ends once downloaded, except for faulty files).
                  </span>
                </label>

                <div className="d-flex flex-column flex-sm-row gap-3 mb-3">
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    disabled={buyingNow || !digitalSupplyConsent}
                    className="btn fw-bold flex-grow-1 py-3 d-inline-flex align-items-center justify-content-center gap-2"
                    style={
                      !digitalSupplyConsent
                        ? {
                            backgroundColor: "#dce7e4",
                            color: "#6b807b",
                            borderRadius: "10px",
                            fontSize: "15.5px",
                            cursor: "not-allowed",
                          }
                        : {
                            backgroundColor: "#a9fa60",
                            color: "#0b3937",
                            borderRadius: "10px",
                            fontSize: "15.5px",
                          }
                    }
                  >
                    {buyingNow
                      ? "Redirecting to Stripe..."
                      : `Buy Now — Instant Download (£${activePrice})`}
                    <ArrowRight size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => addToBasket(product.slug, license, 1, true, product)}
                    className="btn fw-bold py-3 px-4"
                    style={{
                      backgroundColor: "#0b3937",
                      color: "#ffffff",
                      borderRadius: "10px",
                    }}
                  >
                    Add to Cart
                  </button>
                </div>

                <div className="small text-muted d-flex flex-wrap align-items-center gap-2">
                  <span>
                    <Lock size={13} className="me-1" /> Secure checkout via Stripe (Cards, Apple Pay, Google Pay)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Resources */}
          <h4 className="fw-bold mb-3" style={{ color: "#0b3937" }}>
            Frequently Paired Resources
          </h4>
          <div className="row g-4">
            {related.map((item) => (
              <div key={item.slug} className="col-md-4">
                <Link href={`/shop/${item.slug}`} className="text-decoration-none d-block h-100">
                  <div className="bg-white rounded-4 p-3 shadow-sm h-100 border">
                    <ProductCoverArtwork product={item} compact={true} />
                    <div className="mt-3 fw-bold" style={{ color: "#0b3937" }}>
                      {item.title}
                    </div>
                    <div className="small text-muted mt-1">
                      From &pound;{item.individualPriceGbp} &bull; {item.format}
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
      <FooterThree />
    </>
  );
}
