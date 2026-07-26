import React from "react";
import "../Styles/whyUs.css";

const points = [
  { stat: "500+", label: "Ceilings Installed" },
  { stat: "10+", label: "Years Experience" },
  { stat: "100%", label: "On-Site Quality Check" },
  { stat: "5 Yr", label: "Workmanship Warranty" },
];

function WhyUs() {
  return (
    <section className="whyus_section">
      <div className="whyus_wrap">
        <div className="whyus_text">
          <span className="whyus_eyebrow">Why Choose Us</span>
          <h2 className="whyus_heading">
            Built By People Who Actually Climb The Ladder
          </h2>
          <p className="whyus_desc">
            We don't outsource installation to random labour on the day of
            work. Our own trained team designs, measures, and installs every
            ceiling — so what you approve on paper is exactly what goes up.
          </p>
          <ul className="whyus_list">
            <li>Free on-site measurement and consultation</li>
            <li>Fixed quote before work starts, no hidden costs</li>
            <li>Branded gypsum, POP, and lighting material only</li>
            <li>Dedicated site supervisor for every project</li>
          </ul>
        </div>

        <div className="whyus_stats">
          {points.map((p, i) => (
            <div className="whyus_stat-card" key={i}>
              <span className="whyus_stat-num">{p.stat}</span>
              <span className="whyus_stat-label">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyUs;