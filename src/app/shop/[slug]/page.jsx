import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/shop/ProductDetailClient";
import { SHOP_PRODUCTS, getShopProductBySlug } from "@/data/shop-data";

export function generateStaticParams() {
  return SHOP_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getShopProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found | Axonova Digital Shop" };
  }
  return {
    title: `${product.title} | Axonova Digital Shop`,
    description: product.shortDescription,
    alternates: {
      canonical: `https://axonovaconsulting.co.uk/shop/${product.slug}`,
    },
  };
}

export default async function ShopProductPage({ params }) {
  const { slug } = await params;
  const product = getShopProductBySlug(slug);
  if (!product) notFound();

  return <ProductDetailClient product={product} />;
}
