import React from "react";
import "../Styles/services.css";

import g1 from "../assets/985231165414152.jpg";
import g2 from "../assets/2533343537135598.jpg";
import g3 from "../assets/Bed wall design.jpg";
import g4 from "../assets/False Ceiling Designs 🔥🏠.jpg";
import g5 from "../assets/Master bedroom design- Designed by Mona Interiors_.jpg";

const servicesData = [
  {
    title: "POP False Ceiling",
    desc: "Smooth, seamless plaster finish for a clean, modern base look.",
    img: g1,
    size: "large",
  },
  {
    title: "Gypsum Board Ceiling",
    desc: "Lightweight, fire-resistant panels with a factory-finish install.",
    img: g2,
    size: "small",
  },
  {
    title: "Cove & Profile Lighting",
    desc: "Hidden LED channels that wash light along the ceiling edge.",
    img: g3,
    size: "small",
  },
  {
    title: "Wooden & Louvers Ceiling",
    desc: "Warm, textured wood-finish slats for premium interiors.",
    img: g4,
    size: "small",
  },
  {
    title: "Designer Ceiling with Chandeliers",
    desc: "Multi-level design built around your statement light fixture.",
    img: g5,
    size: "large",
  },
];

function Services() {
  return (
    <section className="services_section" id="services">
      <div className="services_wrap">
        <div className="services_head">
          <span className="services_eyebrow">What We Build</span>
          <h2 className="services_heading">False Ceiling Services</h2>
          <p className="services_subtext">
            From a single-room POP border to a full designer ceiling with
            layered lighting — we handle every stage on site.
          </p>
        </div>

        <div className="services_grid">
          {servicesData.map((item, i) => (
            <div
              className={`services_card services_card-${item.size}`}
              key={i}
              style={{ backgroundImage: `url(${item.img})` }}
            >
              <div className="services_card-overlay"></div>
              <span className="services_card-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="services_card-text">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className="services_card-link">View Details →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
