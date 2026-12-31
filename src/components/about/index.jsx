"use client";
import AboutArea from "@/common/about-area";

import CompanyArea from "./company-area";
import HeaderThree from "@/layout/headers/header-3";
import FooterThree from "@/layout/footers/footer-3";
import BreadcrumbTwo from "@/common/breadcrumbs/breadcrumb-2";
import MissionArea from "./missions";
import Approaches from "./approachs";

const About = () => {
  return (
    <>
      <HeaderThree />
      <main>
        <BreadcrumbTwo
          title="About us"
          innertitle="About us"
          subtitle="Practical AI consulting, certified training, and safe workflows built in London."
        />
        <CompanyArea />
        <Approaches />
        <MissionArea />
        <AboutArea />
      </main>
      <FooterThree style_contact={true} style_team={true} />
    </>
  );
};

export default About;
