import React, { useEffect, useState } from "react";
import "../Styles/gallery.css";

import g1 from "../assets/karma-construction-pop-false-ceiling-nagpur (1).jpg";
import g2 from "../assets/karma-construction-pop-false-ceiling-nagpur (2).jpg";
import g3 from "../assets/karma-construction-pop-false-ceiling-nagpur (3).jpg";
import g4 from "../assets/karma-construction-pop-false-ceiling-nagpur (4).jpg";
import g5 from "../assets/karma-construction-pop-false-ceiling-nagpur (5).jpg";
import { NavLink } from "react-router-dom";

const galleryItems = [
  {
    img: g1,
    title: "Curved Ring Ceiling",
    cat: "Bedroom",
  },
  {
    img: g2,
    title: "Wood Ring Light",
    cat: "Living Room",
  },
  {
    img: g3,
    title: "Hexagon Cove Lighting",
    cat: "Bedroom",
  },
  {
    img: g4,
    title: "Trapezoid Cove Ceiling",
    cat: "Bedroom",
  },
  {
    img: g5,
    title: "Rounded Cove Ceiling",
    cat: "Living Room",
  },
];

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  // Close lightbox with Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }

      if (e.key === "ArrowRight") {
        setSelectedImage((prev) => {
          if (prev === null) return prev;

          return (prev + 1) % galleryItems.length;
        });
      }

      if (e.key === "ArrowLeft") {
        setSelectedImage((prev) => {
          if (prev === null) return prev;

          return (prev - 1 + galleryItems.length) % galleryItems.length;
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling while lightbox is open
  useEffect(() => {
    if (selectedImage !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <section className="gallery_section" id="gallery">
      <div className="gallery_wrap">
        {/* HEADER */}
        <div className="gallery_top">
          <div>
            <span className="gallery_eyebrow">Selected Work</span>

            <h2 className="gallery_heading">
              Designed for
              <br />
              <em>the way you live.</em>
            </h2>
          </div>

          <p className="gallery_intro">
            Thoughtful ceiling designs and lighting details created to give
            every room its own character.
          </p>
        </div>

        {/* GALLERY */}
        <div className="gallery_list">
          {galleryItems.map((item, index) => (
            <article className="gallery_item" key={item.img}>
              <button
                type="button"
                className="gallery_image-button"
                onClick={() => setSelectedImage(index)}
                aria-label={`View ${item.title} in full screen`}
              >
                <div className="gallery_image">
                  <img
                    src={item.img}
                    alt={item.title}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />

                  <span className="gallery_index">0{index + 1}</span>

                  <div className="gallery_hover">
                    <span>View Full Image</span>

                    <span className="gallery_hover-arrow">↗</span>
                  </div>
                </div>
              </button>

              <div className="gallery_details">
                <span>{item.cat}</span>

                <h3>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>

        {/* EXPLORE MORE */}
        <div className="gallery_explore">
          <NavLink to="/main_gallery" className="gallery_explore-btn">
            <span>Explore More Projects</span>
            <span className="gallery_explore-arrow">↗</span>
          </NavLink>
        </div>

        {/* FOOTER */}
        <div className="gallery_footer">
          <span>05 — Projects</span>

          <span>Interior · Lighting · Ceiling</span>
        </div>
      </div>

      {/* =================================
          FULL SCREEN LIGHTBOX
      ================================= */}
      {selectedImage !== null && (
        <div
          className="gallery_lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close */}
          <button
            type="button"
            className="gallery_lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            ×
          </button>

          {/* Previous */}
          <button
            type="button"
            className="gallery_lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();

              setSelectedImage(
                (selectedImage - 1 + galleryItems.length) % galleryItems.length,
              );
            }}
            aria-label="Previous image"
          >
            ‹
          </button>

          {/* Image */}
          <div
            className="gallery_lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryItems[selectedImage].img}
              alt={galleryItems[selectedImage].title}
            />

            <div className="gallery_lightbox-info">
              <span>{galleryItems[selectedImage].cat}</span>

              <h3>{galleryItems[selectedImage].title}</h3>

              <small>
                {String(selectedImage + 1).padStart(2, "0")} /{" "}
                {String(galleryItems.length).padStart(2, "0")}
              </small>
            </div>
          </div>

          {/* Next */}
          <button
            type="button"
            className="gallery_lightbox-next"
            onClick={(e) => {
              e.stopPropagation();

              setSelectedImage((selectedImage + 1) % galleryItems.length);
            }}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

export default Gallery;
