// import React, { useState } from "react";
// import "../Styles/header.css";
// import logo from "../assets/logo.png";
// import { NavLink } from "react-router-dom";
// function Header() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <header className="header_container">
//       <div className="header_logo">
//         <img src={logo} alt="Karma Construction" />
//       </div>

//       <nav className={`header_nav ${menuOpen ? "header_nav-open" : ""}`}>
//         <ul className="header_nav-list">
//           <li>
//             <a href="/" onClick={() => setMenuOpen(false)}>
//               Home
//             </a>
//           </li>
//           <li>
//             <a href="#about" onClick={() => setMenuOpen(false)}>
//               About
//             </a>
//           </li>
//           <li>
//             <a href="#services" onClick={() => setMenuOpen(false)}>
//               Services
//             </a>
//           </li>
//           <li>
//             <a href="/gallery" onClick={() => setMenuOpen(false)}>
//               Gallery
//             </a>
//           </li>
//           <li>
//             <a href="/contact" onClick={() => setMenuOpen(false)}>
//               Contact
//             </a>
//           </li>
//         </ul>
//       </nav>

//       <button className="header_quote-btn header_quote-btn-desktop">
//         Get Quote
//       </button>

//       <button
//         className={`header_menu-toggle ${menuOpen ? "header_menu-toggle-open" : ""}`}
//         aria-label="Toggle menu"
//         onClick={() => setMenuOpen(!menuOpen)}
//       >
//         <span></span>
//         <span></span>
//         <span></span>
//       </button>
//     </header>
//   );
// }

// export default Header;
import React, { useEffect, useState } from "react";
import "../Styles/header.css";
import logo from "../assets/logo.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Gallery", id: "gallery" },
    { name: "Contact", id: "contact" },
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      setActiveSection(id);

      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  /* =========================================
     ACTIVE SECTION
  ========================================= */

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      // Always Home when at the top
      if (scrollPosition < 100) {
        setActiveSection("home");
        return;
      }

      const sections = navItems
        .map((item) => {
          const element = document.getElementById(item.id);

          if (!element) return null;

          return {
            id: item.id,
            top: element.getBoundingClientRect().top + window.scrollY,
          };
        })
        .filter(Boolean);

      /*
        Find the last section that has
        reached the top of the viewport.
      */

      let currentSection = "home";

      sections.forEach((section) => {
        if (scrollPosition >= section.top - 150) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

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
          onClick={() => scrollToSection("home")}
          aria-label="Go to home"
        >
          <img src={logo} alt="Karma Construction" />
        </button>

        {/* Navigation */}

        <nav className={`header_nav ${menuOpen ? "header_nav-open" : ""}`}>
          <ul className="header_nav-list">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`header_nav-link ${
                    activeSection === item.id ? "header_nav-link-active" : ""
                  }`}
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Quote */}

        <button
          className="header_quote-btn header_quote-btn-desktop"
          onClick={() => scrollToSection("contact")}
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
