import React, { Suspense } from "react";
import BookClient from "@/components/book/BookClient";
import { getBookedSlotsMap } from "@/lib/persistence";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Book a Consultation or 1:1 AI Coaching | Axonova Consulting",
  description:
    "Schedule a Free 20-Min AI Discovery Call, Executive AI Strategy Consultation (£250), or 1:1 Personalised AI Coaching (£195) in Europe/London time.",
  alternates: {
    canonical: "https://axonovaconsulting.co.uk/book",
  },
  openGraph: {
    title: "Book Your AI Strategy or Coaching Session | Axonova",
    description:
      "Instant Europe/London booking for free discovery calls, paid strategy consultations, and 1:1 executive AI coaching.",
    url: "https://axonovaconsulting.co.uk/book",
    siteName: "Axonova Consulting",
    locale: "en_GB",
    type: "website",
  },
};

export default async function BookPage() {
  const bookedSlots = await getBookedSlotsMap();

  return (
    <Suspense fallback={<div className="p-5 text-center">Loading booking calendar...</div>}>
      <BookClient initialBookedSlots={bookedSlots} />
    </Suspense>
  );
}
