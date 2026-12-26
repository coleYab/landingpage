import { getPublicProducts } from "@/lib/persistence";
import { CASE_STUDIES } from "@/data/our-work-data";
import { getAllResources } from "@/lib/resources-cms";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://axonovaconsulting.co.uk";

  const staticRoutes = [
    "",
    "/about",
    "/academy",
    "/service/ai-consulting",
    "/service/ai-automations",
    "/service/ai-coaching",
    "/service-details",
    "/shop",
    "/our-work",
    "/resources",
    "/ai-readiness-assessment",
    "/book",
    "/new-service",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/cookie-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const products = await getPublicProducts();
  const shopRoutes = products.map((p) => ({
    url: `${baseUrl}/shop/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const caseRoutes = CASE_STUDIES.map((cs) => ({
    url: `${baseUrl}/our-work/${cs.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const articles = await getAllResources();
  const articleRoutes = articles.map((a) => ({
    url: `${baseUrl}/resources/${a.slug}`,
    lastModified: new Date(a.publishedAt || Date.now()),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...shopRoutes, ...caseRoutes, ...articleRoutes];
}
