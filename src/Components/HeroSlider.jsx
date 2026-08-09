import React, { useState, useEffect, useCallback } from "react";
import "../Styles/heroSlider.css";

import slide1 from "../assets/karma-construction-pop-false-ceiling-nagpur (1).jpg";
import slide2 from "../assets/karma-construction-pop-false-ceiling-nagpur (2).jpg";
import slide3 from "../assets/karma-construction-pop-false-ceiling-nagpur (3).jpg";
import slide4 from "../assets/karma-construction-pop-false-ceiling-nagpur (4).jpg";
import slide5 from "../assets/karma-construction-pop-false-ceiling-nagpur (5).jpg";

// Each image gets its own position.
// This helps keep the POP / false ceiling visible.
const slides = [
  {
    image: slide1,
    desktopPosition: "center 15%",
    mobilePosition: "center center",
  },
  {
    image: slide2,
    desktopPosition: "center 15%",
    mobilePosition: "center center",
  },
  {
    image: slide3,
    desktopPosition: "center 20%",
    mobilePosition: "center center",
  },
  {
    image: slide4,
    desktopPosition: "center 10%",
    mobilePosition: "center center",
  },
  {
    image: slide5,
    desktopPosition: "center 15%",
    mobilePosition: "center center",
  },
];

const AUTO_SLIDE_INTERVAL = 4000;

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // Next slide
  const goToNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  // Previous slide
  const goToPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Automatic slider
  useEffect(() => {
    const timer = setInterval(() => {
      goToNext();
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, [goToNext]);

  // Go to specific slide
  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <div className="hero_slider">
      {/* =========================
          SLIDES
      ========================= */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero_slide ${
            index === current ? "hero_slide-active" : ""
          }`}
          style={{
            "--desktop-position": slide.desktopPosition,
            "--mobile-position": slide.mobilePosition,
            backgroundImage: `url("${slide.image}")`,
          }}
        />
      ))}

      {/* =========================
          LEFT ARROW
      ========================= */}
      <button
        type="button"
        className="hero_slider-arrow hero_slider-arrow-left"
        onClick={goToPrev}
        aria-label="Previous slide"
      >
        ‹
      </button>

      {/* =========================
          RIGHT ARROW
      ========================= */}
      <button
        type="button"
        className="hero_slider-arrow hero_slider-arrow-right"
        onClick={goToNext}
        aria-label="Next slide"
      >
        ›
      </button>

      {/* =========================
          DOTS
      ========================= */}
      <div className="hero_slider-dots">
        {slides.map((_, index) => (
          <button
            type="button"
            key={index}
            className={`hero_slider-dot ${
              index === current ? "hero_slider-dot-active" : ""
            }`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroSlider;
