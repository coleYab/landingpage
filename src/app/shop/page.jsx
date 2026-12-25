import ShopCatalogClient from "@/components/shop/ShopCatalogClient";

export const metadata = {
  title: "Digital Resource Shop | Prompt Libraries, Toolkits & Playbooks | Axonova",
  description:
    "Instant-download AI Prompt Libraries, Toolkits, Playbooks, Handbooks, Books, and Frameworks for HR, Talent Acquisition, L&D, Performance Management, HRBP, and Risk Management.",
  alternates: {
    canonical: "https://axonovaconsulting.co.uk/shop",
  },
  openGraph: {
    title: "Axonova Digital Resource Shop",
    description:
      "Vetted, UK-GDPR-safe prompt libraries and frameworks with instant GBP Stripe Checkout.",
    url: "https://axonovaconsulting.co.uk/shop",
    siteName: "Axonova Consulting",
    locale: "en_GB",
    type: "website",
  },
};

export default function ShopPage() {
  return <ShopCatalogClient />;
}
