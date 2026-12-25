import Link from "next/link";
import { notFound } from "next/navigation";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import NewsletterCapture from "@/components/common/NewsletterCapture";
import { getAllResources, getResourceBySlug } from "@/lib/resources-cms";
import { getShopProductBySlug } from "@/data/shop-data";
import { ArrowLeft, ArrowRight, Clock, ShoppingBag, User } from "lucide-react";

export async function generateStaticParams() {
  const articles = await getAllResources();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getResourceBySlug(slug);
  if (!article) return { title: "Article Not Found | Axonova Resources" };

  return {
    title: `${article.title} | Axonova Insights`,
    description: article.summary,
    keywords: article.seoKeywords,
    alternates: {
      canonical: `https://axonovaconsulting.co.uk/resources/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.summary,
      url: `https://axonovaconsulting.co.uk/resources/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.authorName],
    },
  };
}

export default async function ResourceDetailPage({ params }) {
  const { slug } = await params;
  const article = await getResourceBySlug(slug);
  if (!article) notFound();

  const relatedProduct = article.relatedShopSlug
    ? getShopProductBySlug(article.relatedShopSlug)
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: article.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "Axonova Consulting",
      url: "https://axonovaconsulting.co.uk",
    },
  };

  return (
    <>
      <HeaderThree />
      <main style={{ paddingTop: "115px", backgroundColor: "#ffffff", minHeight: "100vh" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <div className="container py-5">
          <div className="mx-auto" style={{ maxWidth: "820px" }}>
            <div className="small text-muted mb-3">
              <Link href="/resources" className="text-decoration-none fw-semibold" style={{ color: "#0b3937" }}>
                <ArrowLeft size={14} className="me-1" /> Resources
              </Link>{" "}
              / <span>{article.topic}</span>
            </div>

            <h1 className="fw-bold mb-3" style={{ color: "#0b3937", lineHeight: 1.18 }}>
              {article.title}
            </h1>

            <div className="d-flex flex-wrap align-items-center gap-3 small text-muted pb-4 mb-4 border-bottom">
              <span className="d-inline-flex align-items-center gap-1 fw-semibold" style={{ color: "#0b3937" }}>
                <User size={14} /> By {article.authorName}
              </span>
              <span>&bull;</span>
              <span>{article.authorRole}</span>
              <span>&bull;</span>
              <span className="d-inline-flex align-items-center gap-1">
                <Clock size={14} /> {article.readTime}
              </span>
              <span>&bull;</span>
              <span>{article.publishedAt}</span>
            </div>

            {/* Article HTML Body */}
            <div
              className="axonova-article-prose mb-5"
              style={{
                fontSize: "16.5px",
                lineHeight: 1.75,
                color: "#253936",
              }}
              dangerouslySetInnerHTML={{ __html: article.html }}
            />

            {/* Embedded Shop Product Card matching 14-case-study-and-article-detail.jpg */}
            {relatedProduct && (
              <div
                className="p-4 rounded-4 mb-5 border"
                style={{
                  backgroundColor: "#eef6f3",
                  borderColor: "#b8d8ce",
                }}
              >
                <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                  <div>
                    <div className="small fw-bold text-uppercase mb-1" style={{ color: "#3d6a61" }}>
                      <ShoppingBag size={14} className="me-1" /> Related Digital Resource
                    </div>
                    <h4 className="fw-bold mb-1" style={{ color: "#0b3937" }}>
                      {relatedProduct.title} &mdash; &pound;{relatedProduct.individualPriceGbp}
                    </h4>
                    <p className="small text-secondary mb-0">
                      {relatedProduct.shortDescription}
                    </p>
                  </div>
                  <Link
                    href={`/shop/${relatedProduct.slug}`}
                    className="btn fw-bold rounded-pill px-4 py-2 text-nowrap d-inline-flex align-items-center gap-2"
                    style={{ backgroundColor: "#a9fa60", color: "#0b3937" }}
                  >
                    View in Shop <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            )}

            {/* Inline GDPR Newsletter Signup */}
            <NewsletterCapture
              source={`article:${article.slug}`}
              variant="compact"
              title="Subscribe to Practical AI Briefings"
              subtitle="Weekly insights on safe AI workflows for HR & business leaders + our Free Starter HR Prompt Pack."
              buttonLabel="Subscribe"
            />
          </div>
        </div>
      </main>
      <FooterThree />
    </>
  );
}
