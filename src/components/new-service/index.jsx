"use client";

import BreadcrumbTwo from "@/common/breadcrumbs/breadcrumb-2";
import FooterThree from "@/layout/footers/footer-3";
import RequestServiceArea from "../contact/service-form-area";
import HeaderThree from "@/layout/headers/header-3";

const NewService = () => {
  return (
    <>
      <HeaderThree />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <BreadcrumbTwo
              title="Get Started"
              innertitle="Get Started"
              subtitle="Tell us your goals and preferred service so we can tailor the right AI roadmap for your team."
            />
            <RequestServiceArea />
          </main>
          <FooterThree style_contact={true} style_team={true} />
        </div>
      </div>
    </>
  );
};

export default NewService;
