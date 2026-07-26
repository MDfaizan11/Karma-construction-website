import React, { useState, useEffect, useCallback } from "react";
import "../Styles/heroSlider.css";

import slide1 from "../assets/985231165414152.jpg";
import slide2 from "../assets/2533343537135598.jpg";
import slide3 from "../assets/Bed wall design.jpg";
import slide4 from "../assets/False Ceiling Designs 🔥🏠.jpg";
import slide5 from "../assets/Master bedroom design- Designed by Mona Interiors_.jpg";

const slides = [slide1, slide2, slide3, slide4, slide5];
const AUTO_SLIDE_INTERVAL = 4000; // 4 seconds

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const goToNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const goToPrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Automatic sliding
  useEffect(() => {
    const timer = setInterval(goToNext, AUTO_SLIDE_INTERVAL);
    return () => clearInterval(timer); // cleanup on unmount
  }, [goToNext]);

  return (
    <div className="hero_slider">
      {slides.map((img, index) => (
        <div
          key={index}
          className={`hero_slide ${index === current ? "hero_slide-active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      <button
        className="hero_slider-arrow hero_slider-arrow-left"
        onClick={goToPrev}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        className="hero_slider-arrow hero_slider-arrow-right"
        onClick={goToNext}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="hero_slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`hero_slider-dot ${index === current ? "hero_slider-dot-active" : ""}`}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroSlider;
