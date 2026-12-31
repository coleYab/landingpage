import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { serviceTabs, services } from "./service-details-page";
import hero_image from "../../../public/assets/img/service/sv-details-1.jpg";
import answer_question_data from "@/data/answer-question-data";
import AnswerQuestion from "@/common/answer-question";
import { ArrowRight, Check, CheckCircle, Bot, UserCheck } from "lucide-react";

const WaveDivider = () => (
  <div
    aria-hidden="true"
    style={{
      position: "relative",
      backgroundColor: "#0b3937",
      height: "100px",
      width: "100vw",
      left: "50%",
      marginLeft: "-50vw",
      overflow: "hidden",
      marginTop: "12px",
      marginBottom: "44px",
    }}
  >
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "100%",
        overflow: "hidden",
        lineHeight: 0,
      }}
    >
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "relative",
          display: "block",
          width: "calc(100% + 1.3px)",
          height: "100px",
        }}
      >
        <path
          fill="#0b3937"
          fillOpacity="1"
          d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,186.7C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
        <path
          fill="#a9fa60"
          fillOpacity="1"
          d="M0,256L48,250.7C96,245,192,235,288,208C384,181,480,139,576,144C672,149,768,203,864,229.3C960,256,1056,256,1152,234.7C1248,213,1344,171,1392,149.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
        <path
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="2"
          d="M480,130 C600,120, 700,200, 864,220 C960,240, 1050,220, 1150,190"
        />
        <path
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.5"
          d="M900,200 C1000,240, 1100,200, 1300,100"
        />
        <path
          fill="#ffffff"
          fillOpacity="1"
          d="M0,288L48,280C96,272,192,256,288,250.7C384,245,480,248,576,256C672,264,768,272,864,266.7C960,261,1056,256,1152,245.3C1248,235,1344,229,1392,226.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </svg>
    </div>
  </div>
);

const getDefaultTab = () => serviceTabs[0]?.id ?? "";

const ServiceDetailsArea = ({ initialTab }) => {
  const [activeTab, setActiveTab] = useState(initialTab ?? getDefaultTab());

  useEffect(() => {
    setActiveTab(initialTab ?? getDefaultTab());
  }, [initialTab]);
  const service = services[activeTab];

  if (!service) {
    return null;
  }

  const renderModules = () => {
    // const router = useRouter();
    if (!service.modules?.length) return null;
    return (
      <div className="sv-details-text mb-50">
        <h3 className="sv-details-text-title pb-20">Training Programs</h3>
        <div className="row">
          {service.modules.map((module, index) => (
            <div
              key={`${service.id}-module-${index}`}
              className="col-md-6 mb-30"
            >
              <style jsx>{`
                .modern-card {
                  position: relative;
                  height: 450px;
                  border-radius: 16px;
                  overflow: hidden;
                  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
                  cursor: pointer;
                  background-color: #000;
                }

                /* BASE IMAGE LAYER */
                .state-image-layer {
                  position: absolute;
                  top: 0;
                  left: 0;
                  width: 100%;
                  height: 100%;
                  z-index: 1;
                }

                .bg-image {
                  position: absolute;
                  top: 0;
                  left: 0;
                  width: 100%;
                  height: 100%;
                  background-image: url("/assets/img/modules/${index + 1}.png");
                  background-size: cover;
                  background-position: center;
                  transition: transform 0.5s ease;
                }

                .modern-card:hover .bg-image {
                  transform: scale(1.05);
                }

                /* NEW COLOR OVERLAY (#0b3937) */
                .bg-color-overlay {
                  position: absolute;
                  top: 0;
                  left: 0;
                  width: 100%;
                  height: 100%;
                  background-color: rgba(
                    11,
                    57,
                    55,
                    0.6
                  ); /* #0b3937 with transparency */
                  z-index: 2;
                }

                /* Bottom gradient for readability */
                .bg-overlay {
                  position: absolute;
                  top: 0;
                  left: 0;
                  width: 100%;
                  height: 100%;
                  background: linear-gradient(
                    to bottom,
                    rgba(0, 0, 0, 0) 40%,
                    rgba(0, 0, 0, 0.8) 100%
                  );
                  z-index: 3;
                }

                .image-layer-content {
                  position: absolute;
                  bottom: 0;
                  left: 0;
                  width: 100%;
                  padding: 30px;
                  color: #fff;
                  z-index: 4;
                }

                /* HOVER LAYER */
                .state-hover-layer {
                  position: absolute;
                  top: 0;
                  left: 0;
                  width: 100%;
                  height: 100%;
                  z-index: 10;
                  background-color: #0b3937;
                  padding: 30px;
                  opacity: 0;
                  transition: opacity 0.4s ease-in-out;
                  display: flex;
                  flex-direction: column;
                  justify-content: center;
                  color: #a9fa60;
                }

                .modern-card:hover .state-hover-layer {
                  opacity: 1;
                }

                .eyebrow {
                  font-size: 0.85rem;
                  font-weight: 600;
                  letter-spacing: 1px;
                  text-transform: uppercase;
                  opacity: 0.8;
                  margin-bottom: 10px;
                  display: block;
                }

                .card-title {
                  font-size: 1.6rem;
                  font-weight: 700;
                  line-height: 1.3;
                  margin-bottom: 15px;
                  color: #fff;
                }

                .hover-description {
                  font-size: 1rem;
                  line-height: 1.5;
                  margin-bottom: 20px;
                  opacity: 0.95;
                }

                .purchase-btn {
                  border: none;
                  padding: 12px 24px;
                  border-radius: 8px;
                  font-weight: 700;
                  width: 100%;
                  text-transform: uppercase;
                  font-size: 0.9rem;
                  letter-spacing: 0.5px;
                  transition: all 0.2s ease;
                  cursor: pointer;
                  margin-top: auto;
                }

                .purchase-btn:hover {
                  background-color: #f0f0f0;
                  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
                }
              `}</style>

              <div className="modern-card">
                <div className="state-image-layer">
                  <div className="bg-image"></div>

                  {/* NEW COLOR OVERLAY */}
                  <div className="bg-color-overlay"></div>

                  <div className="bg-overlay"></div>

                  <div className="image-layer-content">
                    <span className="eyebrow" style={{ color: "#a9fa60" }}>
                      Module
                    </span>
                    <h4 className="card-title">{module.title}</h4>
                  </div>
                </div>

                <div className="state-hover-layer">
                  <span className="eyebrow">Overview</span>
                  <h4 className="card-title" style={{ color: "#a9fa60" }}>
                    {module.title}
                  </h4>
                  <p className="hover-description" style={{ color: "#a9fa60" }}>
                    {module.description}
                  </p>
                  <p
                    className="hover-description"
                    style={{ fontSize: "0.9rem", color: "#a9fa60" }}
                  >
                    <strong>Outcome:</strong> {module.outcome}
                  </p>

                  <Link
                    className="purchase-btn tp-btn-blue-lg"
                    href={"/book"}
                    style={{
                      backgroundColor: "#a9fa60",
                      color: "#0b3937",
                    }}
                  >
                    Book This Programme
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  const renderChecklist = (title, items, iconClass = null) => {
    if (!items?.length) return null;

    const iconMap = {
      "fal fa-check": Check,
      "fal fa-check-circle": CheckCircle,
      "fal fa-robot": Bot,
      "fal fa-user-check": UserCheck,
    };

    const IconComponent =
      iconClass && iconMap[iconClass] ? iconMap[iconClass] : Check;

    return (
      <div className="sv-details-text mb-5">
        <h3
          className="sv-details-text-title fw-bold mb-4"
          style={{ color: "#0b3937", fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)" }}
        >
          {title}
        </h3>
        <div className="row g-3">
          {items.map((item, i) => {
            const colonIdx = typeof item === "string" ? item.indexOf(":") : -1;
            const hasHeading = colonIdx > 0 && colonIdx < 48;
            const head = hasHeading ? item.slice(0, colonIdx).trim() : null;
            const body = hasHeading ? item.slice(colonIdx + 1).trim() : item;

            return (
              <div key={i} className="col-md-6">
                <div
                  className="h-100 rounded-4 p-3 p-md-4 d-flex align-items-start gap-3"
                  style={{
                    backgroundColor: "#f7faf9",
                    border: "1px solid #dce6e3",
                  }}
                >
                  <span
                    className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                    style={{
                      width: "36px",
                      height: "36px",
                      backgroundColor: "#0b3937",
                      color: "#a9fa60",
                      marginTop: "2px",
                    }}
                  >
                    <IconComponent size={18} />
                  </span>
                  <div style={{ fontSize: "15.5px", lineHeight: 1.55, color: "#35504b" }}>
                    {head ? (
                      <>
                        <div className="fw-bold mb-1" style={{ color: "#0b3937", fontSize: "16px" }}>
                          {head}
                        </div>
                        <div>{body}</div>
                      </>
                    ) : (
                      <div className="fw-semibold" style={{ color: "#0b3937" }}>
                        {body}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };
  const renderApproachCards = () => {
    if (!service.ourApproach?.length) return null;

    return (
      <div className="sv-details-text mb-5">
        <h3
          className="sv-details-text-title fw-bold mb-4"
          style={{ color: "#0b3937", fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)" }}
        >
          Our Approach
        </h3>
        <div className="d-flex flex-column gap-3">
          {service.ourApproach.map((item, index) => {
            if (typeof item !== "string" || !item.includes(":")) {
              return null;
            }
            const [rawHeading, ...rest] = item.split(":");
            const heading = rawHeading.trim();
            const detail = rest.join(":").trim();

            return (
              <div
                key={index}
                className="rounded-4 p-3 p-md-4 d-flex align-items-start gap-3 gap-md-4"
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #dce6e3",
                  borderLeft: "4px solid #0b3937",
                }}
              >
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-3 fw-bold flex-shrink-0"
                  style={{
                    width: "44px",
                    height: "44px",
                    backgroundColor: "#0b3937",
                    color: "#a9fa60",
                    fontSize: "16px",
                  }}
                >
                  0{index + 1}
                </span>
                <div>
                  <h4 className="fw-bold mb-1" style={{ color: "#0b3937", fontSize: "18px" }}>
                    {heading}
                  </h4>
                  <p className="mb-0" style={{ color: "#4a6661", fontSize: "15.5px", lineHeight: 1.55 }}>
                    {detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderSplitList = (title, items, iconClass = "fal fa-check") => {
    if (!items?.length) return null;
    const IconComponent = iconClass === "fal fa-user-check" ? UserCheck : CheckCircle;
    return (
      <div className="sv-details-text mb-5">
        <h3
          className="sv-details-text-title fw-bold mb-4"
          style={{ color: "#0b3937", fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)" }}
        >
          {title}
        </h3>
        <div className="row g-3">
          {items.map((item, index) => (
            <div key={`${service.id}-${title}-${index}`} className="col-md-6">
              <div
                className="h-100 rounded-4 p-3 d-flex align-items-center gap-3"
                style={{
                  backgroundColor: "#f7faf9",
                  border: "1px solid #dce6e3",
                }}
              >
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                  style={{
                    width: "34px",
                    height: "34px",
                    backgroundColor: "#0b3937",
                    color: "#a9fa60",
                  }}
                >
                  <IconComponent size={16} />
                </span>
                <span className="fw-semibold" style={{ color: "#0b3937", fontSize: "15.5px" }}>
                  {item}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderOverview = () => (
    <div className="sv-details-title-box mb-5">
      <h2
        className="sv-details-subtitle fw-bold mb-3"
        style={{ color: "#0b3937", fontSize: "clamp(1.3rem, 2vw, 1.6rem)" }}
      >
        {service.subtitle}
      </h2>

      {renderHero()}
      <p
        className="mb-3"
        style={{ color: "#1c3330", fontSize: "18px", lineHeight: 1.65, fontWeight: 500, maxWidth: "900px" }}
      >
        {service.intro}
      </p>
      {service.overview && (
        <p
          className="mb-0"
          style={{ color: "#4a6661", fontSize: "16.5px", lineHeight: 1.65, maxWidth: "900px" }}
        >
          {service.overview}
        </p>
      )}
    </div>
  );

  // const renderHighlights = () => {
  //   if (!service.highlight && !service.empower) return null;

  //   return (
  //     <div className="card mb-5 bg-white border-1">
  //       <div className="card-body p-4 p-md-5">
  //         {(service.highlight || service.empower) && (
  //           <h3
  //             className="card-title mb-4 fw-bold"
  //             style={{
  //               color: "#0b3937",
  //             }}
  //           >
  //             Key Highlights
  //           </h3>
  //         )}

  //         {service.highlight && (
  //           <p className="lead fw-medium mb-3">
  //             <i className="bi bi-check-circle-fill text-success me-2"></i>
  //             {service.highlight}
  //           </p>
  //         )}

  //         {service.empower && (
  //           <p className="mb-4">
  //             <i className="bi bi-star-fill me-2"></i>
  //             {service.empower}
  //           </p>
  //         )}

  //         <div className="mt-4">
  //           <Link
  //             className="tp-btn-blue-lg tp-btn-hover alt-color-black"
  //             href="/new-service"
  //           >
  //             <span
  //               style={{
  //                 color: "white",
  //               }}
  //             >
  //               Start Now
  //             </span>
  //             <b></b>
  //           </Link>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // };

  const renderHighlights = () => {
    if (!service.highlight && !service.empower) return null;

    return (
      <div className="w-100 mt-4">
        <div
          className="rounded-4 mb-5 p-4 p-md-5 text-center"
          style={{
            background:
              "radial-gradient(circle at 85% 20%, rgba(169,250,96,0.16), transparent 45%), linear-gradient(145deg, #072624 0%, #0b3937 100%)",
            border: "1px solid rgba(169,250,96,0.28)",
            boxShadow: "0 18px 40px rgba(6,36,34,0.14)",
            color: "#ffffff",
          }}
        >
          <h3 className="fw-bold mb-3" style={{ color: "#ffffff", fontSize: "clamp(1.45rem, 2.4vw, 2rem)" }}>
            Core Benefits &amp; Outcomes
          </h3>

          {service.highlight && (
            <p
              className="mx-auto mb-3"
              style={{ color: "#e6f5f1", fontSize: "17px", lineHeight: 1.6, maxWidth: "780px" }}
            >
              {service.highlight}
            </p>
          )}

          {service.empower && (
            <p
              className="mx-auto mb-4"
              style={{ color: "#c2ddd7", fontSize: "15.5px", lineHeight: 1.6, maxWidth: "720px" }}
            >
              {service.empower}
            </p>
          )}

          <Link
            href="/book"
            className="btn rounded-pill fw-bold px-4 py-3 d-inline-flex align-items-center gap-2"
            style={{
              backgroundColor: "#a9fa60",
              color: "#0b3937",
              fontSize: "15px",
            }}
          >
            {service.highlightButtonText || "Book a Discovery Call"} <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    );
  };

  const renderServiceCards = () => {
    if (!service.serviceCards?.length) return null;

    return (
      <div className="sv-details-text mb-5">
        <style jsx>{`
          .svc-overview-card {
            position: relative;
            overflow: hidden;
            border-radius: 20px;
            min-height: 360px;
            border: 1px solid rgba(11, 57, 55, 0.14);
            box-shadow: 0 12px 32px rgba(6, 36, 34, 0.1);
            transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          }
          .svc-overview-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 20px 44px rgba(6, 36, 34, 0.18);
            border-color: rgba(169, 250, 96, 0.55);
          }
          .svc-overview-bg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
          }
          .svc-overview-card:hover .svc-overview-bg {
            transform: scale(1.05);
          }
        `}</style>
        <div className="row g-4">
          {service.serviceCards.map((card) => (
            <div key={card.id} className="col-md-6">
              <div className="svc-overview-card h-100 d-flex flex-column justify-content-center p-4 p-lg-5">
                <Image
                  src={card.background}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="svc-overview-bg"
                  style={{ objectFit: "cover" }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(160deg, rgba(6,36,34,0.72) 0%, rgba(6,36,34,0.82) 100%)",
                    zIndex: 1,
                  }}
                />
                <div className="position-relative" style={{ zIndex: 2 }}>
                  <h3
                    className="fw-bold mb-3"
                    style={{
                      color: "#ffffff",
                      fontSize: "clamp(1.65rem, 2.4vw, 2.15rem)",
                      lineHeight: 1.2,
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="mb-4"
                    style={{
                      color: "#e6f5f1",
                      fontSize: "17.5px",
                      lineHeight: 1.6,
                    }}
                  >
                    {card.description}
                  </p>
                  <Link
                    href={card.href || `/service/${card.targetTab}`}
                    className="btn rounded-pill fw-bold px-4 d-inline-flex align-items-center gap-2"
                    style={{
                      backgroundColor: "#a9fa60",
                      color: "#0b3937",
                      fontSize: "15px",
                      paddingTop: "11px",
                      paddingBottom: "11px",
                    }}
                  >
                    {card.actionLabel} <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderWhyChooseUs = () => {
    if (!service.whyChooseUs?.length) return null;

    return (
      <div
        className="sv-details-text mb-60"
        style={{
          color: "#0b3937",
        }}
      >
        <div className="d-flex align-items-center mb-3 gap-3">
          <span className="badge bg-secondary text-white">1.4</span>
          <h2 className="sv-details-title mb-0">Why Choose Us</h2>
        </div>
        <div className="row g-4">
          {service.whyChooseUs.map((item, index) => (
            <div key={`${service.id}-why-${index}`} className="col-md-6">
              <div className="why-card border rounded h-100 p-4">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <span className="step-number">{index + 1}</span>
                  <h4 className="mb-0">{item.title}</h4>
                </div>
                <p className="mb-0">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderAbout = () => {
    if (!service.about) return null;

    return (
      <div className="sv-details-text mb-60">
        <div className="row g-4 align-items-start">
          <div className="col-lg-6">
            <div className="about-card border rounded h-100 p-4">
              <h3 className="mb-3">About Axonova Consulting</h3>
              <p className="mb-4">{service.about.intro}</p>
              {service.about.paragraphs?.map((paragraph, index) => (
                <p key={`${service.id}-about-${index}`} className="mb-3">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <div className="mission-card border rounded p-4 h-100 bg-light">
              <h4 className="mb-3">Our Mission</h4>
              <p>{service.about.mission}</p>
              <div className="mt-4">
                <h4 className="mb-3">Our Approach</h4>
                <ul className="list-unstyled mb-0">
                  {service.about.approachPrinciples?.map((principle, index) => (
                    <li
                      key={`${service.id}-principle-${index}`}
                      className="mb-3"
                    >
                      <strong>{principle.title}:</strong>{" "}
                      {principle.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        {service.about.values?.length ? (
          <div className="row g-4 mt-4">
            {service.about.values.map((value, index) => (
              <div key={`${service.id}-value-${index}`} className="col-md-4">
                <div className="value-card border rounded h-100 p-4">
                  <h5>{value.title}</h5>
                  <p className="mb-0">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : null}
        {service.about.closing && (
          <div className="about-closing mt-4 p-4 border rounded bg-white">
            <p className="mb-0">{service.about.closing}</p>
          </div>
        )}
      </div>
    );
  };

  const renderHero = () => {
    if (!service.hero) return null;

    return (
      <div className="sv-details-hero mb-4">
        <div
          className="position-relative overflow-hidden rounded-4 shadow-sm w-100"
          style={{
            backgroundColor: "#0b3937",
            aspectRatio: "16 / 7",
            maxHeight: "440px",
            width: "100%",
            border: "1px solid rgba(11,57,55,0.12)",
          }}
        >
          <Image
            src={service.hero}
            alt={service.title}
            fill
            sizes="(max-width: 1200px) 100vw, 1140px"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
            priority
          />
          <div
            aria-hidden="true"
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,36,34,0.04) 40%, rgba(6,36,34,0.42) 100%)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    );
  };

  const renderServiceSpecificContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <>
            {renderOverview()}
            {renderServiceCards()}
            {renderWhyChooseUs()}
            {renderAbout()}
            {renderHighlights()}
          </>
        );
      case "ai-training":
        return (
          <>
            {renderOverview()}
            {renderModules()}

            <WaveDivider />
            {renderChecklist("Why It Works", service.benefits)}

            {/* <div
              style={{
                position: "relative",
                // Changed to Primary Color: #0b3937
                backgroundColor: "#0b3937",
                height: "100px",
                width: "100%",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "30px",
                color: "white",
              }}
            >
              <div
                class="wave-container"
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  overflow: "hidden",
                  lineHeight: 0,
                }}
              >
                <svg
                  viewBox="0 0 1440 320"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{
                    position: "relative",
                    display: "block",
                    width: "calc(100% + 1.3px)",
                    height: "100px",
                  }}
                >
                  <path
                    // Changed fill to Primary Color: #0b3937
                    fill="#0b3937"
                    fillOpacity="1"
                    d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,186.7C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                  ></path>

                  <path
                    // Changed fill to Secondary Color: #a9fa60
                    fill="#a9fa60"
                    fillOpacity="1"
                    d="M0,256L48,250.7C96,245,192,235,288,208C384,181,480,139,576,144C672,149,768,203,864,229.3C960,256,1056,256,1152,234.7C1248,213,1344,171,1392,149.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                  ></path>

                  <path
                    fill="none"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="2"
                    d="M480,130 C600,120, 700,200, 864,220 C960,240, 1050,220, 1150,190"
                  ></path>
                  <path
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.5"
                    d="M900,200 C1000,240, 1100,200, 1300,100"
                  ></path>

                  <path
                    fill="#ffffff"
                    fillOpacity="1"
                    d="M0,288L48,280C96,272,192,256,288,250.7C384,245,480,248,576,256C672,264,768,272,864,266.7C960,261,1056,256,1152,245.3C1248,235,1344,229,1392,226.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                  ></path>
                </svg>
              </div>
            </div> */}
            {renderHighlights()}
          </>
        );
      case "ai-consulting":
        return (
          <>
            {renderOverview()}

            <WaveDivider />
            {renderChecklist("What we cover", service.whatWeCover)}

            <WaveDivider />
            {renderChecklist(
              "How we work",
              service.howWeWork,
              "fal fa-check-circle"
            )}
            {renderHighlights()}
          </>
        );
      case "ai-automations":
        return (
          <>
            {renderOverview()}

            <WaveDivider />

            {renderChecklist(
              "Examples of what we automate",
              service.whatWeAutomate,
              "fal fa-robot"
            )}
            <WaveDivider />
            {renderApproachCards()}
            {renderHighlights()}
          </>
        );
      case "ai-coaching":
        return (
          <>
            {renderOverview()}

            <WaveDivider />
            {renderSplitList("What you'll learn", service.whatYoullLearn)}
            {renderSplitList(
              "Who this is for",
              service.whoThisIsFor,
              "fal fa-user-check"
            )}

            <WaveDivider />
            {renderChecklist(
              "Session includes",
              service.sessionIncludes,
              "fal fa-check-circle"
            )}
            {renderHighlights()}
          </>
        );
      default:
        return null;
    }
  };

  const renderCta = () => {
    if (!service.cta) return null;
    return (
      <div className="cta-section text-center mt-5 pt-5">
        <h3 className="mb-4">{service.cta.title}</h3>
        <p className="lead mb-4">{service.cta.description}</p>
        <Link href={service.cta.buttonHref || "/book"} className="btn btn-primary btn-lg">
          {service.cta.button}
        </Link>
        {service.cta.secondaryButton ? (
          <Link
            href={service.cta.secondaryButton.href}
            className="btn btn-outline-primary btn-lg ms-3"
          >
            {service.cta.secondaryButton.label}
          </Link>
        ) : null}
        {service.cta.note && (
          <p className="text-muted mt-3 mb-0">{service.cta.note}</p>
        )}
      </div>
    );
  };

  return (
    <div
      className="sv-details-area mb-50"
      style={{ paddingTop: "48px", overflowX: "clip" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-xl-12 mx-auto">
            <div className="sv-details-wrapper" style={{ paddingLeft: 0 }}>
              {renderServiceSpecificContent()}
              {service?.faqs?.length && (
                <>
                  <h3 className="sv-details-title mb-4 mt-50">
                    Frequently Asked Questions
                  </h3>
                  <AnswerQuestion
                    style={true}
                    answer_question_data={service.faqs}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailsArea;
