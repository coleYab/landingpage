import Wrapper from "@/layouts/wrapper";
import HomeThree from "@/components/homes/home-3";
import { getAllResources } from "@/lib/resources-cms";

export const metadata = {
  // Title: Optimized for the main homepage, using brand and key offering
  title: {
    default:
      "Axonova AI Consulting | Practical Strategy, Training & Automations",
    template: "%s | Axonova AI Consulting",
  },

  // Detailed Description: The main value proposition and key services.
  description:
    "AI Transformation, Done Right. Axonova provides practical AI training, strategy, automations and solutions, enabling your organization to adopt AI safely, confidently, and with measurable value.",

  // Keywords: Essential terms for search engines
  keywords: [
    "AI consulting firm",
    "AI strategy services",
    "AI training and adoption",
    "AI automations and solutions",
    "Business AI transformation",
    "Responsible AI governance",
    "Axonova Digital Agency",
  ],

  // Canonical URL (Highly Recommended): Set to the root domain.
  alternates: {
    canonical: `https://axonovaconsulting.co.uk`,
  },

  // --- Open Graph (og): For sharing on platforms like LinkedIn and Facebook ---
  openGraph: {
    title: "Axonova AI Consulting: Academy, Strategy, Digital Shop & Automations",
    description:
      "We make AI practical, safe, and valuable for your people and your business. Explore the Axonova AI Academy of London, prompt libraries, and executive advisory.",
    url: "https://axonovaconsulting.co.uk/",
    siteName: "Axonova AI Consulting",
    images: [
      {
        url: "https://axonovaconsulting.co.uk/assets/img/logo/logo-small.png",
        width: 1200,
        height: 630,
        alt: "Axonova AI Transformation and Consulting",
      },
    ],
    locale: "en_GB",
    type: "website",
  },

  // --- Twitter Card: For sharing on Twitter/X ---
  twitter: {
    card: "summary_large_image",
    title: "AI Transformation, Done Right | Axonova",
    description:
      "Practical AI training, strategy, and automations enabling your organization to adopt AI with confidence.",
    creator: "@AxonovaOfficial",
    images: ["https://axonovaconsulting.co.uk/assets/img/logo/logo-small.png"],
  },

  // --- General SEO Tags ---
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
};

const HomePage = async () => {
  const articles = await getAllResources();
  const latestArticles = articles.slice(0, 3).map((a) => ({
    slug: a.slug,
    topic: a.topic,
    readTime: a.readTime,
    publishedAt: a.publishedAt,
    title: a.title,
    summary: a.summary,
  }));

  return (
    <Wrapper>
      <HomeThree latestArticles={latestArticles} />
    </Wrapper>
  );
};

export default HomePage;
