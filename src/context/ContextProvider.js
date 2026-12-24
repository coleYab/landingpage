"use client";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getShopProductBySlug } from "@/data/shop-data";
import { trackShopAddToBasket } from "@/lib/analytics";

export const AppContext = createContext();

const CART_STORAGE_KEY = "axonova_shop_basket_v1";

export function useAppContext() {
  return useContext(AppContext);
}

const ContextProvider = ({ children }) => {
  const [isEnter, setIsEnter] = useState(false);
  const [basketItems, setBasketItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [promoCode, setPromoCode] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Validate stored SKUs against current catalog
          const valid = parsed.filter((item) => getShopProductBySlug(item.slug));
          setBasketItems(valid);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(basketItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [basketItems, hydrated]);

  const handleMouseEnter = () => setIsEnter(true);
  const handleMouseLeave = () => setIsEnter(false);

  const addToBasket = (slug, license = "individual", quantity = 1, openDrawer = true) => {
    const product = getShopProductBySlug(slug);
    if (!product) return;

    const unitPriceGbp =
      license === "team" ? product.teamPriceGbp : product.individualPriceGbp;

    setBasketItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.slug === slug && item.license === license
      );
      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          slug: product.slug,
          sku: product.sku,
          title: product.title,
          format: product.format,
          functionArea: product.functionArea,
          license,
          quantity,
          unitPriceGbp,
          fileFormats: product.fileFormats,
        },
      ];
    });

    trackShopAddToBasket({
      slug: product.slug,
      title: product.title,
      license,
      priceGbp: unitPriceGbp,
      quantity,
    });

    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const removeFromBasket = (slug, license) => {
    setBasketItems((prev) =>
      prev.filter((item) => !(item.slug === slug && item.license === license))
    );
  };

  const updateItemLicense = (slug, oldLicense, newLicense) => {
    const product = getShopProductBySlug(slug);
    if (!product || oldLicense === newLicense) return;

    const newPrice =
      newLicense === "team" ? product.teamPriceGbp : product.individualPriceGbp;

    setBasketItems((prev) => {
      const source = prev.find(
        (item) => item.slug === slug && item.license === oldLicense
      );
      if (!source) return prev;

      const target = prev.find(
        (item) => item.slug === slug && item.license === newLicense
      );

      if (target) {
        return prev
          .filter((item) => !(item.slug === slug && item.license === oldLicense))
          .map((item) =>
            item.slug === slug && item.license === newLicense
              ? { ...item, quantity: item.quantity + source.quantity }
              : item
          );
      }

      return prev.map((item) =>
        item.slug === slug && item.license === oldLicense
          ? { ...item, license: newLicense, unitPriceGbp: newPrice }
          : item
      );
    });
  };

  const updateItemQuantity = (slug, license, delta) => {
    setBasketItems((prev) =>
      prev
        .map((item) =>
          item.slug === slug && item.license === license
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearBasket = useCallback(() => {
    setBasketItems([]);
  }, []);

  const enrichedBasket = useMemo(() => {
    return basketItems
      .map((item) => {
        const product = getShopProductBySlug(item.slug);
        if (!product) return null;
        const unitPriceGbp =
          item.license === "team"
            ? product.teamPriceGbp
            : product.individualPriceGbp;
        return {
          ...item,
          title: product.title,
          format: product.format,
          functionArea: product.functionArea,
          unitPriceGbp,
          lineTotalGbp: unitPriceGbp * item.quantity,
        };
      })
      .filter(Boolean);
  }, [basketItems]);

  const subtotalGbp = useMemo(
    () => enrichedBasket.reduce((sum, item) => sum + item.lineTotalGbp, 0),
    [enrichedBasket]
  );

  const totalCount = useMemo(
    () => enrichedBasket.reduce((sum, item) => sum + item.quantity, 0),
    [enrichedBasket]
  );

  const values = {
    isEnter,
    handleMouseEnter,
    handleMouseLeave,
    basketItems: enrichedBasket,
    totalCount,
    subtotalGbp,
    isCartOpen,
    setIsCartOpen,
    promoCode,
    setPromoCode,
    addToBasket,
    removeFromBasket,
    updateItemLicense,
    updateItemQuantity,
    clearBasket,
  };

  return <AppContext.Provider value={values}>{children}</AppContext.Provider>;
};

export default ContextProvider;
