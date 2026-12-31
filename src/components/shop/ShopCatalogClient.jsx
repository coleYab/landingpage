"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import ProductCoverArtwork from "./ProductCoverArtwork";
import {
  SHOP_FORMATS,
  SHOP_FUNCTIONS,
  SHOP_PRODUCTS,
} from "@/data/shop-data";
import { useAppContext } from "@/context/ContextProvider";
import { Search, Star } from "lucide-react";

export default function ShopCatalogClient({ initialProducts = SHOP_PRODUCTS }) {
  const products = Array.isArray(initialProducts) ? initialProducts : SHOP_PRODUCTS;
  const [selectedFormat, setSelectedFormat] = useState("All");
  const [selectedFunction, setSelectedFunction] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const { addToBasket, registerCatalogProducts } = useAppContext();

  useEffect(() => {
    registerCatalogProducts?.(products);
  }, [products, registerCatalogProducts]);

  const formatOptions = useMemo(() => {
    const extras = products
      .map((p) => p.format)
      .filter((f) => f && !SHOP_FORMATS.includes(f));
    return [...SHOP_FORMATS, ...new Set(extras)];
  }, [products]);

  const functionOptions = useMemo(() => {
    const extras = products
      .map((p) => p.functionArea)
      .filter((fn) => fn && !SHOP_FUNCTIONS.includes(fn));
    return [...SHOP_FUNCTIONS, ...new Set(extras)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const formatOk = selectedFormat === "All" || p.format === selectedFormat;
      const fnOk =
        selectedFunction === "All" ||
        p.functionArea === selectedFunction ||
        (p.secondaryFunctions || []).includes(selectedFunction);
      const searchOk =
        !q ||
        (p.title || "").toLowerCase().includes(q) ||
        (p.shortDescription || "").toLowerCase().includes(q) ||
        (p.format || "").toLowerCase().includes(q) ||
        (p.functionArea || "").toLowerCase().includes(q);
      return formatOk && fnOk && searchOk;
    });
  }, [products, selectedFormat, selectedFunction, searchQuery]);

  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "80px", backgroundColor: "#f7faf9", minHeight: "100vh" }}>
        <div className="container pt-3 pb-5">
          {/* Header & Dual-Axis Filters matching 02-digital-shop-page.jpg */}
          <div className="mb-4">
            <div className="small text-muted mb-2">
              <Link href="/resources" className="text-decoration-none text-muted">
                Resources
              </Link>{" "}
              / <span className="fw-semibold" style={{ color: "#0b3937" }}>Shop &amp; Prompt Libraries</span>
            </div>
            <div className="row align-items-end g-3">
              <div className="col-lg-8">
                <h1 className="fw-bold mb-2" style={{ color: "#0b3937" }}>
                  Axonova Digital Resource Shop
                </h1>
                <p className="text-muted mb-0" style={{ fontSize: "16px" }}>
                  Ready-to-use Prompt Libraries, Toolkits, Playbooks, Handbooks, Books &amp;
                  Frameworks for immediate workplace impact — instant checkout &amp; download.
                </p>
              </div>
              <div className="col-lg-4">
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0">
                    <Search size={16} style={{ color: "#54726d" }} />
                  </span>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search prompts, HR, risk..."
                    aria-label="Search digital shop"
                    className="form-control border-start-0"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Formats Filter Row */}
          <div className="axonova-filter-scroll mb-2">
            {formatOptions.map((fmt) => {
              const active = selectedFormat === fmt;
              return (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setSelectedFormat(fmt)}
                  className="btn btn-sm rounded-pill px-3 py-2 fw-semibold"
                  style={
                    active
                      ? { backgroundColor: "#0b3937", color: "#ffffff", border: "1px solid #0b3937" }
                      : { backgroundColor: "#ffffff", color: "#0b3937", border: "1px solid #cfdcd8" }
                  }
                >
                  {fmt}
                </button>
              );
            })}
          </div>

          {/* Functions Filter Row */}
          <div className="axonova-filter-scroll mb-4 pb-2">
            {functionOptions.map((fn) => {
              const active = selectedFunction === fn;
              return (
                <button
                  key={fn}
                  type="button"
                  onClick={() => setSelectedFunction(fn)}
                  className="btn btn-sm rounded-pill px-3 py-1 fw-medium"
                  style={
                    active
                      ? { backgroundColor: "#a9fa60", color: "#0b3937", border: "1px solid #82c447", fontWeight: 700 }
                      : { backgroundColor: "#eef4f2", color: "#34504b", border: "1px solid #d5e2de" }
                  }
                >
                  {fn === "All" ? "All Functions" : fn}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-4 p-5 text-center border">
              <h5 className="fw-bold mb-2" style={{ color: "#0b3937" }}>
                No resources match your current filters
              </h5>
              <p className="text-muted small mb-3">
                Try resetting the format, function, or search filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedFormat("All");
                  setSelectedFunction("All");
                  setSearchQuery("");
                }}
                className="btn rounded-pill px-4 fw-bold"
                style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <div key={product.slug} className="col-lg-4 col-md-6">
                  <div
                    className="card h-100 border-0 shadow-sm p-3 d-flex flex-column justify-content-between"
                    style={{ borderRadius: "18px", backgroundColor: "#ffffff" }}
                  >
                    <div>
                      <Link href={`/shop/${product.slug}`} className="text-decoration-none d-block mb-3">
                        <ProductCoverArtwork product={product} compact={true} />
                      </Link>

                      <span
                        className="badge rounded-pill px-2 py-1 mb-2"
                        style={{
                          backgroundColor: "#f0f5f3",
                          color: "#3e5954",
                          fontSize: "11px",
                        }}
                      >
                        {product.badge}
                      </span>

                      <Link
                        href={`/shop/${product.slug}`}
                        className="text-decoration-none d-block"
                      >
                        <h5 className="fw-bold mb-1" style={{ color: "#0b3937", fontSize: "17px" }}>
                          {product.title}
                        </h5>
                      </Link>

                      <div className="d-flex align-items-center gap-1 small mb-2">
                        <Star size={14} fill="#f59e0b" color="#f59e0b" />
                        <strong style={{ color: "#0b3937" }}>{Number(product.rating ?? 4.9).toFixed(1)}</strong>
                        <span className="text-muted">({product.reviewCount ?? 1})</span>
                      </div>

                      <p className="text-muted small mb-3" style={{ lineHeight: 1.5 }}>
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="pt-2 mt-auto border-top d-flex align-items-center justify-content-between gap-2">
                      <div>
                        <div className="h5 fw-bold mb-0" style={{ color: "#0b3937" }}>
                          &pound;{product.individualPriceGbp}
                        </div>
                        <div className="text-muted" style={{ fontSize: "11px" }}>
                          Team: &pound;{product.teamPriceGbp}
                        </div>
                      </div>

                      <div className="d-flex gap-2">
                        <Link
                          href={`/shop/${product.slug}`}
                          className="btn btn-sm rounded-3 fw-semibold"
                          style={{ border: "1px solid #cddad6", color: "#0b3937" }}
                        >
                          Preview
                        </Link>
                        <button
                          type="button"
                          onClick={() => addToBasket(product.slug, "individual", 1, true, product)}
                          className="btn btn-sm rounded-3 fw-bold"
                          style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <FooterThree />
    </>
  );
}
