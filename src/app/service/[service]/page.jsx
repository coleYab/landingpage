import Wrapper from "@/layouts/wrapper";
import ServiceDetails from "@/components/service-details";
import { services, serviceTabs } from "@/components/service-details/service-details-page";
import { notFound, permanentRedirect } from "next/navigation";

const serviceSlugs = serviceTabs
  .map((tab) => tab.id)
  .filter((id) => id !== "overview");

export const generateStaticParams = () =>
  serviceSlugs.map((service) => ({ service }));

export async function generateMetadata({ params }) {
  const { service } = await params;
  const serviceObj = services[service];
  const serviceTitle = serviceObj?.title || service;

  return {
    title: `${serviceTitle} | Axonova Consulting`,
    description:
      serviceObj?.subtitle ||
      `Expert ${serviceTitle} solutions by Axonova Consulting. Discover practical strategies, governance, and automations that accelerate measurable impact.`,
    keywords: [
      `Axonova ${serviceTitle}`,
      `${serviceTitle} UK`,
      "AI consulting services",
      "Responsible AI governance",
      "AI automations and coaching",
    ],
    alternates: {
      canonical: `https://axonovaconsulting.co.uk/service/${service}`,
    },
    openGraph: {
      title: `${serviceTitle} | Axonova Consulting`,
      description:
        serviceObj?.intro ||
        `Explore Axonova's ${serviceTitle} service for measurable, safe AI adoption.`,
      url: `https://axonovaconsulting.co.uk/service/${service}`,
      siteName: "Axonova Consulting",
      images: [
        {
          url: "https://axonovaconsulting.co.uk/assets/img/logo/logo-small.png",
          width: 1200,
          height: 630,
          alt: `${serviceTitle} - Axonova Consulting`,
        },
      ],
      locale: "en_GB",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${serviceTitle} | Axonova Consulting`,
      description:
        serviceObj?.subtitle ||
        `Ready to scale safely with expert ${serviceTitle}?`,
      creator: "@AxonovaOfficial",
      images: ["https://axonovaconsulting.co.uk/assets/img/logo/logo-small.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

const ServiceDetailsDynamicPage = async ({ params }) => {
  const { service } = await params;

  if (service === "ai-training") {
    permanentRedirect("/academy");
  }

  if (!serviceSlugs.includes(service)) {
    notFound();
  }

  return (
    <Wrapper>
      <ServiceDetails initialTab={service} />
    </Wrapper>
  );
};

export default ServiceDetailsDynamicPage;
