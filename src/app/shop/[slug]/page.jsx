import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/shop/ProductDetailClient";
import { getProductBySlug, getPublicProducts } from "@/lib/persistence";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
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
  const [product, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getPublicProducts(),
  ]);
  if (!product) notFound();

  return <ProductDetailClient product={product} relatedProducts={allProducts} />;
}
