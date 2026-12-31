"use client";
import BreadcrumbTwo from "@/common/breadcrumbs/breadcrumb-2";
import FooterThree from "@/layout/footers/footer-3";

import ServiceDetailsArea from "./service-details-area";
import HeaderThree from "@/layout/headers/header-3";
import { services, serviceTabs } from "./service-details-page";

const ServiceDetails = ({ initialTab }) => {
  const activeService = services[initialTab];
  const title = activeService?.title || "Our Services";
  const subtitle = activeService?.subtitle || "";
  return (
    <>
      <HeaderThree />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <BreadcrumbTwo
              title={title}
              innertitle={title}
              subtitle={subtitle}
              asHeading="h1"
            />
            <ServiceDetailsArea initialTab={initialTab} />
          </main>
          <FooterThree />
        </div>
      </div>
    </>
  );
};

export default ServiceDetails;
