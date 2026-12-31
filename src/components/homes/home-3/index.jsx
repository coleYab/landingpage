"use client";
import FooterThree from "@/layout/footers/footer-3";
import HeaderThree from "@/layout/headers/header-3";
import TestimonialArea from "./testimonial-area";
import BlogArea from "./blog-area";
import CardArea from "../../../common/card-area";
import HeroArea from "./hero-area";
import EcosystemHighlights from "./ecosystem-highlights";
import RatedArea from "./rated-area";
import SalesArea from "../../../common/sales-area";
import ServiceArea from "./service-area";
import ContactFormArea from "@/components/contact/contact-form-area";

const HomeThree = ({ latestArticles }) => {
  return (
    <>
      <HeaderThree />
      <main>
        <HeroArea />
        <EcosystemHighlights />
        <RatedArea />
        <CardArea />
        <ServiceArea />
        <SalesArea />
        <TestimonialArea />
        <BlogArea articles={latestArticles} />
        <ContactFormArea />
      </main>
      <FooterThree />
    </>
  );
};

export default HomeThree;
