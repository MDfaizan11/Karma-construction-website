import React from "react";
import "../Styles/about.css";

import aboutImage from "../assets/985231165414152.jpg";

function About() {
  return (
    <section className="about_section" id="about">
      <div className="about_wrap">

        {/* LEFT IMAGE */}
        <div className="about_visual">
          <div className="about_image">
            <img
              src={aboutImage}
              alt="Premium false ceiling and interior lighting"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="about_badge">
            <span className="about_badge-number">10+</span>
            <span className="about_badge-text">
              Years of
              <br />
              Experience
            </span>
          </div>
        </div>


        {/* RIGHT CONTENT */}
        <div className="about_content">

          <span className="about_eyebrow">
            About Us
          </span>

          <h2 className="about_heading">
            We create ceilings
            <br />
            <em>worth looking up to.</em>
          </h2>

          <p className="about_lead">
            Beautiful interiors begin with thoughtful details.
            We design and install false ceilings and lighting
            solutions that make your space feel complete.
          </p>

          <p className="about_text">
            From the first site visit to the final installation,
            our focus is simple — understand your space, design
            something that suits it, and deliver the finish we
            promised.
          </p>

          <div className="about_features">

            <div className="about_feature">
              <span className="about_feature-number">01</span>

              <div>
                <h3>Thoughtful Design</h3>
                <p>
                  Designs created around your room,
                  lifestyle, and budget.
                </p>
              </div>
            </div>

            <div className="about_feature">
              <span className="about_feature-number">02</span>

              <div>
                <h3>Quality Materials</h3>
                <p>
                  Carefully selected materials for
                  lasting finish and performance.
                </p>
              </div>
            </div>

            <div className="about_feature">
              <span className="about_feature-number">03</span>

              <div>
                <h3>Professional Finish</h3>
                <p>
                  Clean installation with attention
                  to every small detail.
                </p>
              </div>
            </div>

          </div>

          <a href="#contact" className="about_button">
            <span>Start Your Project</span>
            <span>↗</span>
          </a>

        </div>
      </div>
    </section>
  );
}

export default About;