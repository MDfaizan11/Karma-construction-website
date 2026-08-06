import React from "react";
import "../Styles/process.css";

const steps = [
  {
    number: "01",
    title: "Site Visit",
    desc: "We visit your space, take precise measurements, and understand your lighting, design, and functional requirements.",
  },
  {
    number: "02",
    title: "Design",
    desc: "Our team prepares a thoughtful 2D layout and material plan tailored to your space and style.",
  },
  {
    number: "03",
    title: "Quotation",
    desc: "You receive one clear, transparent quotation with no unexpected additions during the project.",
  },
  {
    number: "04",
    title: "Installation",
    desc: "Our experienced team handles installation, wiring, finishing, and every detail with care.",
  },
  {
    number: "05",
    title: "Handover",
    desc: "We complete the final quality check, clean the space, and hand over your finished project with warranty.",
  },
];

function Process() {
  return (
    <section className="process_section" id="process">
      <div className="process_wrap">

        {/* Header */}
        <div className="process_header">
          <div className="process_eyebrow">
            <span className="process_eyebrow-line" />
            Our Process
            <span className="process_eyebrow-line" />
          </div>

          <h2 className="process_heading">
            From First Visit
            <span> To Final Handover</span>
          </h2>

          <p className="process_intro">
            A simple, transparent process designed to make your
            interior journey smooth from start to finish.
          </p>
        </div>

        {/* Process */}
        <div className="process_timeline">

          <div className="process_line">
            <span className="process_line-progress" />
          </div>

          {steps.map((step, index) => (
            <article
              className={`process_step ${
                index % 2 !== 0 ? "process_step-reverse" : ""
              }`}
              key={step.number}
            >
              <div className="process_step-content">

                <span className="process_step-label">
                  STEP {step.number}
                </span>

                <h3 className="process_step-title">
                  {step.title}
                </h3>

                <p className="process_step-desc">
                  {step.desc}
                </p>
              </div>

              <div className="process_number">
                {step.number}
              </div>

              <div className="process_step-space" />
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Process;