import ClockIcon from "@/svg/clock-icon";
import LocationIconThree from "@/svg/location-icon-3";
import Link from "next/link";
import React from "react";

const job_data = {
  sub_title: "Work With Axonova",
  title: (
    <>
      Join Our AI Advisory <br /> &amp; Academy Network
    </>
  ),
  carrer_title: "Associate Opportunities",
  carrer_info: (
    <>
      We collaborate with experienced AI practitioners, HR transformation leads, and automation engineers across London and the UK.
    </>
  ),
  job_info: [
    {
      id: 1,
      category: "Applied AI Trainer (HR & People Ops)",
      job_time: "Associate / Part-time",
      job_location: "London, UK (Hybrid)",
    },
    {
      id: 2,
      category: "Enterprise AI Governance Advisor",
      job_time: "Contract / Advisory",
      job_location: "London, UK",
    },
    {
      id: 3,
      category: "Workflow Automation Architect",
      job_time: "Full-time / Contract",
      job_location: "London, UK (Remote-First)",
    },
  ],
};
const { sub_title, carrer_info, title, carrer_title, job_info } = job_data;

const JobArea = ({ style_carrer }) => {
  return (
    <div className="job-area pt-120 pb-120">
      <div className="container">
        <div className="row">
          <div className="col-xl-12">
            <div className="job-section-box text-center mb-40">
              {style_carrer ? (
                <>
                  <h3 className="tp-section-title">{carrer_title}</h3>
                  <p>{carrer_info}</p>
                </>
              ) : (
                <>
                  <h4 className="inner-section-subtitle">{sub_title}</h4>
                  <h3 className="tp-section-title">{title}</h3>
                </>
              )}
            </div>
          </div>
        </div>
        {job_info.map((item, i) => (
          <div key={i} className="job-post-box">
            <div className="row align-items-center">
              <div className="col-lg-5 col-md-4">
                <div className="job-post-info d-flex justify-content-start align-items-center">
                  <div className="job-post-category">
                    <span>{item.category}</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-5">
                <div className="job-post-wrapper d-flex align-items-center">
                  <div className="job-post-time d-flex align-items-center">
                    <ClockIcon />
                    <span>{item.job_time}</span>
                  </div>
                  <div className="job-post-location d-flex align-items-center">
                    <LocationIconThree />
                    <span>{item.job_location}</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-3">
                <div className="job-post-apply-btn text-start text-md-end">
                  <Link
                    className="tp-btn-inner tp-btn-hover alt-color-orange"
                    href="/contact"
                  >
                    <span>Enquire</span> <b></b>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobArea;
