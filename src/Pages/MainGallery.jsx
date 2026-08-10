import React, { useEffect, useState } from "react";
import "../Styles/mainGallery.css";

// =========================================================
// POP FALSE CEILING IMAGES
// =========================================================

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

// =========================================================
// HALL / LIVING ROOM IMAGES
// =========================================================

import hall_design1 from "../assets/karma-constructio-hall popdesign (1).jpg";
import hall_design2 from "../assets/karma-constructio-hall popdesign (2).jpg";
import hall_design3 from "../assets/karma-constructio-hall popdesign (3).jpg";
import hall_design4 from "../assets/karma-constructio-hall popdesign (4).jpg";
import hall_design5 from "../assets/karma-constructio-hall popdesign (5).jpg";
import hall_design6 from "../assets/karma-constructio-hall popdesign (6).jpg";
import hall_design7 from "../assets/karma-constructio-hall popdesign (7).jpg";
import hall_design8 from "../assets/karma-constructio-hall popdesign 8.jpg";

function MainGallery() {
  // =======================================================
  // STATE
  // =======================================================

  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // =======================================================
  // CATEGORIES
  // =======================================================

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

  // =======================================================
  // GALLERY DATA
  // =======================================================

  const galleryItems = [
    // ---------------- BEDROOM ----------------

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

    // ---------------- LIVING ROOM / HALL ----------------

    {
      image: hall_design1,
      category: "Living Room",
      title: "Modern Hall POP Design",
      alt: "Modern hall POP ceiling design by Karma Construction in Nagpur",
    },

    {
      image: hall_design2,
      category: "Living Room",
      title: "Luxury Living Room POP Design",
      alt: "Luxury living room POP ceiling design by Karma Construction in Nagpur",
    },

    {
      image: hall_design3,
      category: "Living Room",
      title: "Elegant Hall Ceiling Design",
      alt: "Elegant hall false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: hall_design4,
      category: "Living Room",
      title: "Modern Living Room Ceiling",
      alt: "Modern living room false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: hall_design5,
      category: "Living Room",
      title: "Contemporary Hall POP Ceiling",
      alt: "Contemporary hall POP ceiling design by Karma Construction in Nagpur",
    },

    {
      image: hall_design6,
      category: "Living Room",
      title: "Designer Hall POP Ceiling",
      alt: "Designer hall POP false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: hall_design7,
      category: "Living Room",
      title: "Premium Living Room Ceiling",
      alt: "Premium living room false ceiling design by Karma Construction in Nagpur",
    },

    {
      image: hall_design8,
      category: "Living Room",
      title: "Stylish Hall POP Design",
      alt: "Stylish hall POP design by Karma Construction in Nagpur",
    },

    // ---------------- KITCHEN ----------------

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

    // ---------------- DINING ----------------

    {
      image: image07,
      category: "Dining",
      title: "Dining Area POP Ceiling",
      alt: "Dining area POP false ceiling design by Karma Construction in Nagpur",
    },

    // ---------------- PASSAGE ----------------

    {
      image: image08,
      category: "Passage",
      title: "Passage Ceiling Design",
      alt: "Modern passage false ceiling design by Karma Construction in Nagpur",
    },

    // ---------------- WALL DESIGN ----------------

    {
      image: image09,
      category: "Wall Design",
      title: "Decorative POP Wall Design",
      alt: "Decorative POP wall design by Karma Construction in Nagpur",
    },

    // ---------------- BALCONY ----------------

    {
      image: image10,
      category: "Balcony",
      title: "Balcony Ceiling Design",
      alt: "Modern balcony false ceiling design by Karma Construction in Nagpur",
    },
  ];

  // =======================================================
  // FILTER ITEMS
  // =======================================================

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  // =======================================================
  // OPEN IMAGE
  // =======================================================

  const openImage = (index) => {
    setSelectedIndex(index);
    document.body.style.overflow = "hidden";
  };

  // =======================================================
  // CLOSE IMAGE
  // =======================================================

  const closeModal = () => {
    setSelectedIndex(null);
    document.body.style.overflow = "";
  };

  // =======================================================
  // NEXT IMAGE
  // =======================================================

  const nextImage = () => {
    setSelectedIndex((current) => {
      if (current === null || filteredItems.length <= 1) {
        return current;
      }

      return current === filteredItems.length - 1 ? 0 : current + 1;
    });
  };

  // =======================================================
  // PREVIOUS IMAGE
  // =======================================================

  const previousImage = () => {
    setSelectedIndex((current) => {
      if (current === null || filteredItems.length <= 1) {
        return current;
      }

      return current === 0 ? filteredItems.length - 1 : current - 1;
    });
  };

  // =======================================================
  // KEYBOARD CONTROLS
  // =======================================================

  useEffect(() => {
    const handleKeyboard = (event) => {
      if (selectedIndex === null) {
        return;
      }

      if (event.key === "Escape") {
        closeModal();
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }
    };

    document.addEventListener("keydown", handleKeyboard);

    return () => {
      document.removeEventListener("keydown", handleKeyboard);
    };
  }, [selectedIndex, filteredItems.length]);

  // =======================================================
  // CLEANUP
  // =======================================================

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // =======================================================
  // SELECTED IMAGE
  // =======================================================

  const selectedImage =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  // =======================================================
  // TOUCH START
  // =======================================================

  const handleTouchStart = (event) => {
    setTouchEnd(null);

    setTouchStart(event.targetTouches[0].clientX);
  };

  // =======================================================
  // TOUCH MOVE
  // =======================================================

  const handleTouchMove = (event) => {
    setTouchEnd(event.targetTouches[0].clientX);
  };

  // =======================================================
  // TOUCH END
  // =======================================================

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) {
      return;
    }

    const distance = touchStart - touchEnd;
    const minimumSwipeDistance = 50;

    if (distance > minimumSwipeDistance) {
      nextImage();
    }

    if (distance < -minimumSwipeDistance) {
      previousImage();
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  // =======================================================
  // CHANGE FILTER
  // =======================================================

  const changeCategory = (category) => {
    setActiveFilter(category);
    setSelectedIndex(null);

    document.body.style.overflow = "";
  };

  // =======================================================
  // JSX
  // =======================================================

  return (
    <section className="gallery_section">
      {/* Decorative Background */}

      <div className="gallery_decor gallery_decor-one"></div>

      <div className="gallery_decor gallery_decor-two"></div>

      {/* Main Wrapper */}

      <div className="gallery_wrap">
        {/* Header */}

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

        {/* Filters */}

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
              onClick={() => changeCategory(category)}
              aria-pressed={activeFilter === category}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery */}

        <div className="gallery_grid">
          {filteredItems.map((item, index) => (
            <article
              className="gallery_card"
              key={`${item.category}-${index}`}
              onClick={() => openImage(index)}
            >
              <div className="gallery_image-wrapper">
                <img
                  src={item.image}
                  alt={item.alt}
                  /*
                   * First image loads immediately.
                   * Remaining images use browser-native
                   * lazy loading.
                   */
                  loading={index === 0 ? "eager" : "lazy"}
                  /*
                   * First image gets high network priority.
                   */
                  fetchPriority={index === 0 ? "high" : "auto"}
                  /*
                   * Decode asynchronously.
                   */
                  decoding="async"
                  /*
                   * Helps prevent layout shift.
                   */
                  width="800"
                  height="600"
                />

                {/* Overlay */}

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

        {/* Empty State */}

        {filteredItems.length === 0 && (
          <div className="gallery_empty">
            <p>No projects available in this category.</p>
          </div>
        )}
      </div>

      {/* =================================================
          FULLSCREEN IMAGE SLIDER
      ================================================= */}

      {selectedImage && (
        <div
          className="gallery_modal"
          role="dialog"
          aria-modal="true"
          aria-label="Project image preview"
          onClick={closeModal}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Close */}

          <button
            type="button"
            className="gallery_modal-close"
            onClick={(event) => {
              event.stopPropagation();
              closeModal();
            }}
            aria-label="Close image preview"
          >
            ×
          </button>

          {/* Previous */}

          {filteredItems.length > 1 && (
            <button
              type="button"
              className="gallery_modal-prev"
              onClick={(event) => {
                event.stopPropagation();
                previousImage();
              }}
              aria-label="Previous image"
            >
              ‹
            </button>
          )}

          {/* Image */}

          <div
            className="gallery_modal-image-container"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.alt}
              className="gallery_modal-image"
              draggable="false"
              decoding="async"
            />
          </div>

          {/* Next */}

          {filteredItems.length > 1 && (
            <button
              type="button"
              className="gallery_modal-next"
              onClick={(event) => {
                event.stopPropagation();
                nextImage();
              }}
              aria-label="Next image"
            >
              ›
            </button>
          )}

          {/* Information */}

          <div
            className="gallery_modal-info"
            onClick={(event) => event.stopPropagation()}
          >
            <span>{selectedImage.category}</span>

            <h2>{selectedImage.title}</h2>

            <p>
              {selectedIndex + 1} / {filteredItems.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default MainGallery;
