import React, { useEffect, useState } from "react";
import "../Styles/services.css";

import g1 from "../assets/karma-construction-pop-false-ceiling-nagpur (1).jpg";
import g2 from "../assets/karma-construction-pop-false-ceiling-nagpur (2).jpg";
import g3 from "../assets/karma-construction-pop-false-ceiling-nagpur (7).jpg";
import g4 from "../assets/karma-construction-pop-false-ceiling-nagpur (4).jpg";
import g5 from "../assets/karma-construction-pop-false-ceiling-nagpur (5).jpg";
import pvcCeiling from "../assets/karma-construction-pop-false-ceiling-nagpur (8).jpg";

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
  {
    title: "PVC Ceiling",
    desc: "Durable, moisture-resistant PVC panels for stylish and low-maintenance interiors.",
    img: pvcCeiling,
    size: "small",
  },
];

function Services() {
  const [selectedImage, setSelectedImage] = useState(null);

  // Close lightbox with ESC key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent page scrolling while image is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <>
      <section className="services_section" id="services">
        <div className="services_wrap">
          {/* =========================
              HEADING
          ========================= */}
          <div className="services_head">
            <span className="services_eyebrow">What We Build</span>

            <h2 className="services_heading">False Ceiling Services</h2>

            <p className="services_subtext">
              From a single-room POP border to a full designer ceiling with
              layered lighting — we handle every stage on site.
            </p>
          </div>

          {/* =========================
              SERVICE CARDS
          ========================= */}
          <div className="services_grid">
            {servicesData.map((item, i) => (
              <div
                className={`services_card services_card-${item.size}`}
                key={i}
                onClick={() => setSelectedImage(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setSelectedImage(item);
                  }
                }}
              >
                {/* Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="services_card-image"
                />

                {/* Dark overlay */}
                <div className="services_card-overlay"></div>

                {/* Number */}
                <span className="services_card-num">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Card content */}
                <div className="services_card-text">
                  <h3>{item.title}</h3>

                  <p>{item.desc}</p>

                  <span className="services_card-link">View Image →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          FULL SCREEN IMAGE LIGHTBOX
      ===================================================== */}

      {selectedImage && (
        <div
          className="services_lightbox"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            className="services_lightbox-close"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedImage(null);
            }}
            aria-label="Close image"
          >
            ×
          </button>

          {/* Image Container */}
          <div
            className="services_lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.img}
              alt={selectedImage.title}
              className="services_lightbox-image"
            />

            {/* Image title */}
            <div className="services_lightbox-caption">
              <h3>{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Services;
