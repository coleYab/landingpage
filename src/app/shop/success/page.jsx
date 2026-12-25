import React, { Suspense } from "react";
import ShopSuccessClient from "@/components/shop/ShopSuccessClient";

export const metadata = {
  title: "Order Confirmed & Instant Download | Axonova Digital Shop",
  robots: { index: false, follow: false },
};

export default function ShopSuccessPage() {
  return (
    <Suspense fallback={<div className="p-5 text-center">Loading order confirmation...</div>}>
      <ShopSuccessClient />
    </Suspense>
  );
}
