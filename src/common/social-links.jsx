import Link from "next/link";

const social_links = [
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/company/axonova-consulting",
    target: "_blank",
    icon: "fab fa-linkedin-in",
  },
  {
    label: "X (Twitter)",
    link: "https://x.com/AxonovaOfficial",
    target: "_blank",
    icon: "fab fa-twitter",
  },
  {
    label: "Axonova AI Academy",
    link: "https://academy.axonovaconsulting.co.uk",
    target: "_blank",
    icon: "fas fa-graduation-cap",
  },
  {
    label: "Email",
    link: "mailto:info@axonovaconsulting.co.uk",
    target: "",
    icon: "fas fa-envelope",
  },
];

const SocialLinks = () => {
  return (
    <>
      {social_links.map((l, i) => (
        <Link
          key={i}
          href={l.link}
          aria-label={l.label}
          className={l.color}
          target={l.target || undefined}
          rel={l.target === "_blank" ? "noopener noreferrer" : undefined}
        >
          <i className={l.icon}></i>
        </Link>
      ))}
    </>
  );
};

export default SocialLinks;

export const CopyRight = () => {
  return (
    <>
      &copy; {new Date().getFullYear()} Axonova Consulting Ltd &mdash; axonovaconsulting.co.uk
    </>
  );
};

const social_links_two = [
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/company/axonova-consulting",
    target: "_blank",
    icon: "fab fa-linkedin-in",
    color: "4",
  },
  {
    label: "X (Twitter)",
    link: "https://x.com/AxonovaOfficial",
    target: "_blank",
    icon: "fab fa-twitter",
    color: "3",
  },
  {
    label: "Academy",
    link: "https://academy.axonovaconsulting.co.uk",
    target: "_blank",
    icon: "fas fa-graduation-cap",
    color: "1",
  },
  {
    label: "Email",
    link: "mailto:info@axonovaconsulting.co.uk",
    target: "",
    icon: "fas fa-envelope",
    color: "2",
  },
];

export const SocialLinksTwo = () => {
  return (
    <>
      {social_links_two.map((link, i) => (
        <Link
          key={i}
          target={link.target || undefined}
          rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
          aria-label={link.label}
          className={`icon-color-${link.color}`}
          href={link.link}
        >
          <i className={link.icon}></i>
          <span></span>
        </Link>
      ))}
    </>
  );
};
