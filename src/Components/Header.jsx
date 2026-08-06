import React, { useState } from "react";
import "../Styles/header.css";
import logo from "../assets/logo.png";
import { NavLink } from "react-router-dom";
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header_container">
      <div className="header_logo">
        <img src={logo} alt="Karma Construction" />
      </div>

      <nav className={`header_nav ${menuOpen ? "header_nav-open" : ""}`}>
        <ul className="header_nav-list">
          <li>
            <a href="/" onClick={() => setMenuOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>
              About
            </NavLink>
          </li>
          <li>
            <a href="/gallery" onClick={() => setMenuOpen(false)}>
              Gallery
            </a>
          </li>
          <li>
            <a href="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </li>
        </ul>
      </nav>

      <button className="header_quote-btn header_quote-btn-desktop">
        Get Quote
      </button>

      <button
        className={`header_menu-toggle ${menuOpen ? "header_menu-toggle-open" : ""}`}
        aria-label="Toggle menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  );
}

export default Header;
