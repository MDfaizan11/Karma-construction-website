import React from "react";
import "../Styles/footer.css";

import logo from "../assets/ChatGPT Image Aug 9, 2026, 09_38_23 AM.png";

function Footer() {
  const whatsappNumber = "+919373425463"; // Replace with your WhatsApp number

  const whatsappMessage = encodeURIComponent(
    "Hello, I would like to know more about your false ceiling and interior services.",
  );

  return (
    <footer className="footer_section">
      <div className="footer_wrap">
        {/* =================================
            TOP CTA
        ================================= */}
        <div className="footer_cta">
          <div>
            <span className="footer_eyebrow">Have a project in mind?</span>

            <h2>
              Let's create a space
              <br />
              <em>you'll love coming home to.</em>
            </h2>
          </div>

          <a href="/#contact" className="footer_cta-btn">
            <span>Start a Conversation</span>
            <span>↗</span>
          </a>
        </div>

        {/* =================================
            MAIN FOOTER
        ================================= */}
        <div className="footer_main">
          {/* BRAND */}
          <div className="footer_brand">
            <a href="/#home" className="footer_logo">
              <img src={logo} alt="Logo" />
            </a>

            <p>
              Thoughtful false ceiling, lighting, and interior solutions
              designed around the way you live.
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer_whatsapp"
            >
              <span className="footer_whatsapp-icon">↗</span>

              <span>Chat with us on WhatsApp</span>
            </a>
          </div>

          {/* QUICK LINKS */}
          <div className="footer_column">
            <h3>Explore</h3>

            <ul>
              <li>
                <a href="/#home">Home</a>
              </li>

              <li>
                <a href="/#about">About</a>
              </li>

              <li>
                <a href="/#services">Services</a>
              </li>

              <li>
                <a href="/#gallery">Gallery</a>
              </li>

              <li>
                <a href="/#process">Process</a>
              </li>

              <li>
                <a href="/#contact">Contact</a>
              </li>
            </ul>
          </div>

          {/* SERVICES */}
          <div className="footer_column">
            <h3>Services</h3>

            <ul>
              <li>
                <a href="/#services">False Ceiling</a>
              </li>

              <li>
                <a href="/#services">Cove Lighting</a>
              </li>

              <li>
                <a href="/#services">LED Lighting</a>
              </li>

              <li>
                <a href="/#services">Bedroom Ceiling</a>
              </li>

              <li>
                <a href="/#services">Living Room</a>
              </li>

              <li>
                <a href="/#services">Interior Lighting</a>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer_column footer_contact">
            <h3>Contact</h3>

            <div className="footer_contact-item">
              <span>Call</span>

              <a href="tel:+919373425463">+91 9373425463</a>
            </div>

            <div className="footer_contact-item">
              <span>Email</span>

              <a href="mailto:shabazmohammed312@gmail.com">
                shabazmohammed312@gmail.com
              </a>
            </div>

            <div className="footer_contact-item">
              <span>Location</span>

              <p>Nagpur, Maharashtra</p>
            </div>
          </div>
        </div>

        {/* =================================
            BOTTOM
        ================================= */}
        <div className="footer_bottom">
          <p>© {new Date().getFullYear()} Your Company. All rights reserved.</p>

          <div className="footer_bottom-links">
            <a href="/#home">Privacy</a>

            <span>·</span>

            <a href="/#home">Terms</a>
          </div>

          <a href="/#home" className="footer_top" aria-label="Back to top">
            ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
