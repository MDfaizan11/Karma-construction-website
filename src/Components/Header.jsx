import React, { useEffect, useState } from "react";
import "../Styles/header.css";
import logo from "../assets/Karma-construction-logo.png";
import { useNavigate, useLocation } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  const handleNavigation = (item) => {
    // Home and pages with paths
    if (item.path) {
      setMenuOpen(false);
      navigate(item.path);
      return;
    }

    // Sections on homepage
    if (item.id) {
      // If not already on homepage, go home first
      if (location.pathname !== "/") {
        navigate("/");

        // Wait for homepage to render
        setTimeout(() => {
          scrollToSection(item.id);
        }, 100);
      } else {
        scrollToSection(item.id);
      }
    }
  };

  /* =========================================
     CLOSE MOBILE MENU ON RESIZE
  ========================================= */

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 860) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header className="header">
      <div className="header_container">
        {/* Logo */}
        <button
          className="header_logo"
          onClick={() => navigate("/")}
          aria-label="Go to home"
        >
          <img src={logo} alt="Karma Construction" />
        </button>

        {/* Navigation */}
        <nav className={`header_nav ${menuOpen ? "header_nav-open" : ""}`}>
          <ul className="header_nav-list">
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  className="header_nav-link"
                  onClick={() => handleNavigation(item)}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Get Quote */}
        <button
          className="header_quote-btn header_quote-btn-desktop"
          onClick={() => handleNavigation({ id: "contact" })}
        >
          Get Quote
        </button>

        {/* Hamburger */}
        <button
          className={`header_menu-toggle ${
            menuOpen ? "header_menu-toggle-open" : ""
          }`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
