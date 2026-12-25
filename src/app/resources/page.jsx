import ResourcesClient from "@/components/resources/ResourcesClient";
import { getAllResources } from "@/lib/resources-cms";

export const metadata = {
  title: "Resources & Thought Leadership | Axonova Consulting",
  description:
    "Explore Axonova executive briefings on AI Strategy, HR & L&D workflows, UK GDPR governance, and safe prompt engineering.",
  alternates: {
    canonical: "https://axonovaconsulting.co.uk/resources",
  },
  openGraph: {
    title: "Axonova Insights & Thought Leadership",
    description:
      "Practical AI briefings, governance guides, and our free Starter HR Prompt Pack.",
    url: "https://axonovaconsulting.co.uk/resources",
    siteName: "Axonova Consulting",
    locale: "en_GB",
    type: "website",
  },
};

export default async function ResourcesPage() {
  const articles = await getAllResources();
  const list = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    topic: a.topic,
    summary: a.summary,
    publishedAt: a.publishedAt,
    authorName: a.authorName,
    featured: a.featured,
    coverVariant: a.coverVariant,
    readTime: a.readTime,
  }));

  return <ResourcesClient articles={list} />;
}
