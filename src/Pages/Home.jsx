import React from "react";
import Header from "../Components/Header";
import HeroSlider from "../Components/HeroSlider";
import Services from "../Components/Services";
import WhyUs from "../Components/WhyUs";
import Process from "../Components/Process";
import Gallery from "../Components/Gallery";
import "../Styles/home.css";
import About from "./About";
function Home() {
  return (
    <>
      <section className="home_hero-section">
        <HeroSlider />
        <div className="home_hero-overlay"></div>

        {/* <Header /> */}

        <div className="home_hero-content">
          <span className="home_hero-badge">Fast and Reliable</span>
          <h1 className="home_hero-title">
            Design That Inspires,
            <br />
            Ceilings That Transform
          </h1>
          <p className="home_hero-text">
            Karma Construction crafts timeless false ceilings where elegance
            meets functionality. From homes to commercial spaces, we bring your
            vision to life with creativity, precision, and passion.
          </p>
          <div className="home_hero-actions">
            <button className="home_quote-btn-large">
              Book a Free Consultation
            </button>
            <a href="#gallery" className="home_explore-link">
              Explore Our Work
            </a>
          </div>
        </div>
      </section>

      <About id="about" />
      <Services  id="services" />
      <WhyUs />
      <Process />
      <Gallery />
    </>
  );
}

export default Home;
