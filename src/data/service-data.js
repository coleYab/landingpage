import ServiceIconOne from "../svg/service/service-icon-1";
import ServiceIconTwo from "../svg/service/service-icon-2";
import ServiceIconThree from "../svg/service/service-icon-3";
import ServiceIconFoure from "../svg/service/service-icon-4";

const service_data = [
  {
    id: 1,
    icon: <ServiceIconOne />,
    img: <ServiceIconOne />,
    title: "Axonova AI Academy of London",
    href: "/academy",
    ctaLabel: "Explore Academy",
    bg_img: "/assets/img/card/services/service1.png",
    description: (
      <>
        Practical, certified AI courses, live webinars, and team memberships
        delivered via our online Academy portal for real workplace impact.
      </>
    ),
    delay: ".3s",
  },
  {
    id: 2,
    icon: <ServiceIconTwo />,
    img: <ServiceIconTwo />,
    href: "/service/ai-consulting",
    ctaLabel: "Explore Consulting",
    bg_img: "/assets/img/card/services/service2.png",
    title: "AI Consulting",
    description: (
      <>
        End-to-end AI consulting that gives organisations clarity, UK GDPR
        governance, and a measurable strategy.
      </>
    ),
    delay: ".4s",
  },
  {
    id: 3,
    icon: <ServiceIconThree />,
    img: <ServiceIconThree />,
    href: "/service/ai-automations",
    ctaLabel: "View Automations",
    bg_img: "/assets/img/card/services/service3.png",
    title: "AI Automations & Solutions",
    description: (
      <>
        Secure, reliable AI-powered automations with human oversight that
        optimise workflows and reduce admin.
      </>
    ),
    delay: ".5s",
  },
  {
    id: 4,
    icon: <ServiceIconFoure />,
    img: <ServiceIconFoure />,
    href: "/service/ai-coaching",
    ctaLabel: "Explore 1:1 Coaching",
    bg_img: "/assets/img/card/services/service4.webp",
    title: "AI Coaching",
    description: (
      <>
        Personalised 1:1 coaching that demystifies AI for leaders, HRBPs, and
        professionals.
      </>
    ),
    delay: ".6s",
  },
];

export default service_data;
