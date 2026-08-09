import React, { useState } from "react";
import "../Styles/mainGallery.css";

import image01 from "../assets/karma-construction-pop-false-ceiling-nagpur (1).jpg";
import image02 from "../assets/karma-construction-pop-false-ceiling-nagpur (2).jpg";
import image03 from "../assets/karma-construction-pop-false-ceiling-nagpur (3).jpg";
import image04 from "../assets/karma-construction-pop-false-ceiling-nagpur (4).jpg";
import image05 from "../assets/karma-construction-pop-false-ceiling-nagpur (5).jpg";
import image06 from "../assets/karma-construction-pop-false-ceiling-nagpur (6).jpg";
import image07 from "../assets/karma-construction-pop-false-ceiling-nagpur (7).jpg";
import image08 from "../assets/karma-construction-pop-false-ceiling-nagpur (8).jpg";
import image09 from "../assets/karma-construction-pop-false-ceiling-nagpur (9).jpg";
import image10 from "../assets/karma-construction-pop-false-ceiling-nagpur (10).jpg";

function MainGallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    "All",
    "Bedroom",
    "Kitchen",
    "Living Room",
    "Dining",
    "Passage",
    "Wall Design",
    "Balcony",
  ];

  const galleryItems = [
    {
      image: image01,
      category: "Bedroom",
      title: "Modern Bedroom POP Ceiling",
      alt: "Modern bedroom POP false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: image02,
      category: "Bedroom",
      title: "Luxury Bedroom Ceiling",
      alt: "Luxury bedroom false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: image03,
      category: "Living Room",
      title: "Living Room POP Ceiling",
      alt: "Living room POP false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: image04,
      category: "Living Room",
      title: "Modern Living Room Ceiling",
      alt: "Modern living room false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: image05,
      category: "Kitchen",
      title: "Modern Kitchen Ceiling",
      alt: "Modern kitchen POP false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: image06,
      category: "Kitchen",
      title: "Kitchen False Ceiling",
      alt: "Kitchen false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: image07,
      category: "Dining",
      title: "Dining Area POP Ceiling",
      alt: "Dining area POP false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: image08,
      category: "Passage",
      title: "Passage Ceiling Design",
      alt: "Modern passage false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: image09,
      category: "Wall Design",
      title: "Decorative POP Wall Design",
      alt: "Decorative POP wall design by Karma Construction in Nagpur",
    },

    {
      image: image10,
      category: "Balcony",
      title: "Balcony Ceiling Design",
      alt: "Modern balcony false ceiling design by Karma Construction in Nagpur",
    },
  ];

  // =========================================================
  // FILTER IMAGES
  // =========================================================

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <section className="gallery_section" id="gallery">
      <div className="gallery_decor gallery_decor-one"></div>

      <div className="gallery_decor gallery_decor-two"></div>

      <div className="gallery_wrap">
        <div className="gallery_header">
          <div className="gallery_eyebrow">
            <span></span>
            OUR PROJECTS
          </div>

          <h1 className="gallery_heading">
            Our
            <span> Work</span>
          </h1>

          <p className="gallery_description">
            Explore our collection of POP false ceiling, interior ceiling and
            wall design projects completed by Karma Construction in Nagpur.
          </p>
        </div>

        {/* ===================================================
            FILTER BUTTONS
        =================================================== */}

        <div
          className="gallery_filters"
          role="tablist"
          aria-label="Gallery categories"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`gallery_filter ${
                activeFilter === category ? "gallery_filter-active" : ""
              }`}
              onClick={() => setActiveFilter(category)}
              aria-pressed={activeFilter === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery_grid">
          {filteredItems.map((item, index) => (
            <article
              className="gallery_card"
              key={`${item.category}-${index}`}
              onClick={() => setSelectedImage(item)}
            >
              <div className="gallery_image-wrapper">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading={index < 3 ? "eager" : "lazy"}
                />

                {/* IMAGE OVERLAY */}

                <div className="gallery_overlay">
                  <div className="gallery_overlay-content">
                    <span className="gallery_category">{item.category}</span>

                    <h2>{item.title}</h2>

                    <span className="gallery_view">View Project →</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ===================================================
            EMPTY STATE
        =================================================== */}

        {filteredItems.length === 0 && (
          <div className="gallery_empty">
            <p>No projects available in this category.</p>
          </div>
        )}
      </div>

      {/* =====================================================
          IMAGE LIGHTBOX / MODAL
      ===================================================== */}

      {selectedImage && (
        <div
          className="gallery_modal"
          role="dialog"
          aria-modal="true"
          aria-label="Project image preview"
          onClick={closeModal}
        >
          {/* CLOSE BUTTON */}

          <button
            type="button"
            className="gallery_modal-close"
            onClick={closeModal}
            aria-label="Close image preview"
          >
            ×
          </button>

          {/* IMAGE */}

          <img
            src={selectedImage.image}
            alt={selectedImage.alt}
            onClick={(event) => event.stopPropagation()}
          />

          {/* IMAGE INFORMATION */}

          <div className="gallery_modal-info">
            <span>{selectedImage.category}</span>

            <h2>{selectedImage.title}</h2>
          </div>
        </div>
      )}
    </section>
  );
}

export default MainGallery;
