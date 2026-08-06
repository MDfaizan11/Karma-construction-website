import React from "react";
import "../Styles/whyUs.css";

const points = [
  {
    stat: "500+",
    label: "Ceilings Installed",
  },
  {
    stat: "10+",
    label: "Years Experience",
  },
  {
    stat: "100%",
    label: "On-Site Quality Check",
  },
  {
    stat: "5 Yr",
    label: "Workmanship Warranty",
  },
];

const benefits = [
  "Free on-site measurement and consultation",
  "Fixed quote before work starts — no hidden costs",
  "Branded gypsum, POP, PVC and lighting materials",
  "Dedicated site supervisor for every project",
];

function WhyUs() {
  return (
    <section className="whyus_section" id="why-us">
      <div className="whyus_wrap">

        {/* =================================================
            LEFT CONTENT
        ================================================= */}
        <div className="whyus_content">

          <span className="whyus_eyebrow">
            Why Choose Us
          </span>

          <h2 className="whyus_heading">
            Quality Ceilings.
            <br />
            <span>Built To Last.</span>
          </h2>

          <p className="whyus_desc">
            We don't outsource installation to random labour on the day of
            work. Our trained team handles the design, measurement and
            installation of every ceiling — so what you approve on paper
            is exactly what goes up in your space.
          </p>


          {/* Benefits */}
          <div className="whyus_benefits">
            {benefits.map((benefit, index) => (
              <div className="whyus_benefit" key={index}>

                <span className="whyus_check">
                  ✓
                </span>

                <span className="whyus_benefit-text">
                  {benefit}
                </span>

              </div>
            ))}
          </div>


          {/* Small trust line */}
          <div className="whyus_trust">

            <div className="whyus_trust-icon">
              ✓
            </div>

            <div>
              <strong>Professional Installation</strong>
              <span>
                From measurement to final finishing
              </span>
            </div>

          </div>

        </div>


        {/* =================================================
            RIGHT SIDE
        ================================================= */}
        <div className="whyus_visual">

          {/* Experience card */}
          <div className="whyus_experience-card">

            <div className="whyus_experience-top">
              <span>OUR EXPERIENCE</span>

              <span className="whyus_experience-dot"></span>
            </div>

            <div className="whyus_big-number">
              10<span>+</span>
            </div>

            <h3>
              Years of Experience
            </h3>

            <p>
              Creating elegant POP, gypsum, PVC and designer ceilings
              for homes and commercial spaces.
            </p>

            <div className="whyus_line"></div>

            <div className="whyus_experience-bottom">
              <span>DESIGN</span>
              <span>INSTALLATION</span>
              <span>FINISHING</span>
            </div>

          </div>


          {/* Stats */}
          <div className="whyus_stats">

            {points.map((point, index) => (
              <div
                className="whyus_stat-card"
                key={index}
              >

                <span className="whyus_stat-number">
                  {point.stat}
                </span>

                <span className="whyus_stat-label">
                  {point.label}
                </span>

                <span className="whyus_stat-line"></span>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyUs;