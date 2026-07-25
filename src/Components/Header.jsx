import React from "react";
import "../Styles/header.css";
import logo from "../assets/logo.png"; // Your logo

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <img src={logo} alt="Karma Construction" />
      </div>

      <nav>
        <ul className="header_nav_container">
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/gallery">Gallery</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>

      <button className="quote-btn">Get Quote</button>
    </header>
  );
}

export default Header;