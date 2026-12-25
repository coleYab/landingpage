import OurWorkClient from "@/components/our-work/OurWorkClient";

export const metadata = {
  title: "Our Work & Client Impact | Axonova Consulting",
  description:
    "Explore measurable AI outcomes across UK FinTech, Financial Advisory, Professional Services, and Healthcare — including 2+ hours saved daily per employee.",
  alternates: {
    canonical: "https://axonovaconsulting.co.uk/our-work",
  },
  openGraph: {
    title: "Our Work & Client Impact | Axonova Consulting",
    description:
      "Case studies, sector benchmarks, and client testimonials proving safe, practical AI adoption.",
    url: "https://axonovaconsulting.co.uk/our-work",
    siteName: "Axonova Consulting",
    locale: "en_GB",
    type: "website",
  },
};

export default function OurWorkPage() {
  return <OurWorkClient />;
}
