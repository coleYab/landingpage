import AcademyPageClient from "@/components/academy/AcademyPageClient";
import { getPublicCourses } from "@/lib/persistence";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Axonova AI Academy of London | Practical AI Courses & Certificates",
  description:
    "Explore Axonova AI Academy of London: role-based AI training, live Zoom webinars, and practitioner memberships delivered via our Thinkific learning portal.",
  alternates: {
    canonical: "https://axonovaconsulting.co.uk/academy",
  },
  openGraph: {
    title: "Axonova AI Academy of London | Practical AI Training",
    description:
      "Certified practical AI courses, live webinars, and memberships for HR, leadership, and business teams.",
    url: "https://axonovaconsulting.co.uk/academy",
    siteName: "Axonova Consulting",
    locale: "en_GB",
    type: "website",
  },
};

export default async function AcademyPage() {
  const courses = await getPublicCourses();
  return <AcademyPageClient initialCourses={courses} />;
}
