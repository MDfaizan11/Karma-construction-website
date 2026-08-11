// import React, { useEffect, useState } from "react";
// import "../Styles/mainGallery.css";
// import { galleryItems } from "../data/imageholder";
// import { preloadImages } from "../utils/imagepreloader";
// // import image01 from "../assets/karma-construction-pop-false-ceiling-nagpur (1).jpg";
// // import image02 from "../assets/karma-construction-pop-false-ceiling-nagpur (2).jpg";
// // import image03 from "../assets/karma-construction-pop-false-ceiling-nagpur (3).jpg";
// // import image04 from "../assets/karma-construction-pop-false-ceiling-nagpur (4).jpg";
// // import image05 from "../assets/karma-construction-pop-false-ceiling-nagpur (5).jpg";
// // import image06 from "../assets/karma-construction-pop-false-ceiling-nagpur (6).jpg";
// // import image07 from "../assets/karma-construction-pop-false-ceiling-nagpur (7).jpg";
// // import image08 from "../assets/karma-construction-pop-false-ceiling-nagpur (8).jpg";
// // import image09 from "../assets/karma-construction-pop-false-ceiling-nagpur (9).jpg";
// // import image10 from "../assets/karma-construction-pop-false-ceiling-nagpur (10).jpg";

// // =========================================================
// // HALL / LIVING ROOM IMAGES
// // =========================================================

// // import hall_design1 from "../assets/karma-constructio-hall popdesign (1).jpg";
// // import hall_design2 from "../assets/karma-constructio-hall popdesign (2).jpg";
// // import hall_design3 from "../assets/karma-constructio-hall popdesign (3).jpg";
// // import hall_design4 from "../assets/karma-constructio-hall popdesign (4).jpg";
// // import hall_design5 from "../assets/karma-constructio-hall popdesign (5).jpg";
// // import hall_design6 from "../assets/karma-constructio-hall popdesign (6).jpg";
// // import hall_design7 from "../assets/karma-constructio-hall popdesign (7).jpg";
// // import hall_design8 from "../assets/karma-constructio-hall popdesign 8.jpg";

// // import bedroom_design from "../assets/karma-constructio-bedroom_design (1).jpg";
// // import bedroom_design1 from "../assets/karma-constructio-bedroom_design (1).png";
// // import bedroom_design2 from "../assets/karma-constructio-bedroom_design (2).jpg";
// // import bedroom_design3 from "../assets/karma-constructio-bedroom_design (3).jpg";
// // import bedroom_design4 from "../assets/karma-constructio-bedroom_design (4).jpg";

// // import kitchen_design from "../assets/karma-construction_kitchen-design 1.jpg";
// // import kitchen_design1 from "../assets/karma-construction_kitchen-design 2.jpg";
// // import kitchen_design2 from "../assets/karma-construction_kitchen-design 3.jpg";
// // import kitchen_design3 from "../assets/karma-construction_kitchen-design 4.jpg";
// // import kitchen_design4 from "../assets/karma-construction_kitchen-design.jpg";

// // import wall_design from "../assets/karma-construction_wall design.jpg";
// // import wall_design1 from "../assets/karma-construction_wall design 1.jpg";
// // import wall_design2 from "../assets/karma-construction_wall design 2.jpg";
// // import wall_design3 from "../assets/karma-construction_wall design 3.jpg";
// // import wall_design4 from "../assets/karma-construction_wall design 4.jpg";

// // import passage_area from "../assets/karma-construction_passage_design1.jpg";
// // import passage_area1 from "../assets/karma-construction-passage-design 1.jpg";
// // import passage_area2 from "../assets/karma-construction_passage_design 2.jpg";
// // import passage_area3 from "../assets/karma-construction_passage_design 3.jpg";
// // import passage_area4 from "../assets/karma-construction_passage_design 4.png";
// // import passage_area5 from "../assets/karma-construction_passage_design 5.png";

// // import balcony_design1 from "../assets/karma_construction_balcony_image 1.jpg";
// // import balcony_design2 from "../assets/karma_construction_balcony_image 2.jpg";
// // import balcony_design3 from "../assets/karma_construction_balcony_image 3.jpg";
// // import balcony_design4 from "../assets/karma_construction_balcony_image 4.jpg";
// // import balcony_design5 from "../assets/karma_construction_balcony_image 5.jpg";
// // import balcony_design6 from "../assets/karma_construction_balcony_image 6.jpg";

// function MainGallery() {
//   const [activeFilter, setActiveFilter] = useState("All");
//   const [selectedIndex, setSelectedIndex] = useState(null);

//   const [touchStart, setTouchStart] = useState(null);
//   const [touchEnd, setTouchEnd] = useState(null);

//   useEffect(() => {
//     const imageUrls = galleryItems.map((item) => item.image);

//     preloadImages(imageUrls, 4, 4);
//   }, []);
//   const categories = [
//     "All",
//     "Bedroom",
//     "Kitchen",
//     "Living Room",
//     // "Dining",
//     "Passage",
//     "Wall Design",
//     "Balcony",
//   ];

//   const galleryItems = [
//     // ---------------- BEDROOM ----------------

//     {
//       image: image08,
//       category: "Bedroom",
//       title: "Modern Bedroom POP Ceiling",
//       alt: "Modern passage false ceiling design by Karma Construction in Nagpur",
//       description:
//         "A modern passage false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: image01,
//       category: "Bedroom",
//       title: "Modern Bedroom POP Ceiling",
//       alt: "Modern bedroom POP false ceiling design by Karma Construction in Nagpur",
//     },

//     {
//       image: image02,
//       category: "Bedroom",
//       title: "Luxury Bedroom Ceiling",
//       alt: "Luxury bedroom false ceiling design by Karma Construction in Nagpur",
//     },

//     {
//       image: bedroom_design,
//       category: "Bedroom",
//       title: "Elegant Bedroom POP Design",
//       alt: "Elegant bedroom POP ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: bedroom_design1,
//       category: "Bedroom",
//       title: "Contemporary Bedroom Ceiling",
//       alt: "Contemporary bedroom false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: bedroom_design2,
//       category: "Bedroom",
//       title: "Designer Bedroom POP Ceiling",
//       alt: "Designer bedroom POP false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: bedroom_design3,
//       category: "Bedroom",
//       title: "Premium Bedroom Ceiling",
//       alt: "Premium bedroom false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: bedroom_design4,
//       category: "Bedroom",
//       title: "Stylish Bedroom POP Design",
//       alt: "Stylish bedroom POP design by Karma Construction in Nagpur",
//     },
//     {
//       image: image06,
//       category: "Bedroom",
//       title: "Kitchen False Ceiling",
//       alt: "Kitchen false ceiling design by Karma Construction in Nagpur",
//     },
//     // ---------------- LIVING ROOM / HALL ----------------

//     {
//       image: hall_design1,
//       category: "Living Room",
//       title: "Modern Hall POP Design",
//       alt: "Modern hall POP ceiling design by Karma Construction in Nagpur",
//     },

//     {
//       image: hall_design2,
//       category: "Living Room",
//       title: "Luxury Living Room POP Design",
//       alt: "Luxury living room POP ceiling design by Karma Construction in Nagpur",
//     },

//     {
//       image: hall_design3,
//       category: "Living Room",
//       title: "Elegant Hall Ceiling Design",
//       alt: "Elegant hall false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: image10,
//       category: "Living Room",
//       title: "Elegant Hall Ceiling Design",
//       alt: "Elegant hall false ceiling design by Karma Construction in Nagpur",
//     },

//     {
//       image: hall_design4,
//       category: "Living Room",
//       title: "Modern Living Room Ceiling",
//       alt: "Modern living room false ceiling design by Karma Construction in Nagpur",
//     },

//     {
//       image: hall_design5,
//       category: "Living Room",
//       title: "Contemporary Hall POP Ceiling",
//       alt: "Contemporary hall POP ceiling design by Karma Construction in Nagpur",
//     },

//     {
//       image: hall_design6,
//       category: "Living Room",
//       title: "Designer Hall POP Ceiling",
//       alt: "Designer hall POP false ceiling design by Karma Construction in Nagpur",
//     },

//     {
//       image: hall_design7,
//       category: "Living Room",
//       title: "Premium Living Room Ceiling",
//       alt: "Premium living room false ceiling design by Karma Construction in Nagpur",
//     },

//     {
//       image: hall_design8,
//       category: "Living Room",
//       title: "Stylish Hall POP Design",
//       alt: "Stylish hall POP design by Karma Construction in Nagpur",
//     },
//     {
//       image: image05,
//       category: "Living Room",
//       title: "Modern Kitchen Ceiling",
//       alt: "Modern kitchen POP false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: image09,
//       category: "Living Room",
//       title: "Decorative POP Wall Design",
//       alt: "Decorative POP wall design by Karma Construction in Nagpur",
//     },

//     {
//       image: kitchen_design,
//       category: "Kitchen",
//       title: "Elegant Kitchen POP Design",
//       alt: "Elegant kitchen POP false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: kitchen_design1,
//       category: "Kitchen",
//       title: "Contemporary Kitchen Ceiling",
//       alt: "Contemporary kitchen false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: kitchen_design2,
//       category: "Kitchen",
//       title: "Designer Kitchen POP Ceiling",
//       alt: "Designer kitchen POP false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: kitchen_design3,
//       category: "Kitchen",
//       title: "Modern Kitchen POP Design",
//       alt: "Modern kitchen POP false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: kitchen_design4,
//       category: "Kitchen",
//       title: "Elegant Kitchen False Ceiling",
//       alt: "Elegant kitchen false ceiling design by Karma Construction in Nagpur",
//     },

//     {
//       image: passage_area,
//       category: "Passage",
//       title: "Elegant Passage POP Design",
//       alt: "Elegant passage POP false ceiling design by Karma Construction in Nagpur",
//       description:
//         "An elegant passage POP false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: passage_area1,
//       category: "Passage",
//       title: "Contemporary Passage Ceiling",
//       alt: "Contemporary passage false ceiling design by Karma Construction in Nagpur",
//       description:
//         "A contemporary passage false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: passage_area2,
//       category: "Passage",
//       title: "Modern Passage POP Design",
//       alt: "Modern passage POP false ceiling design by Karma Construction in Nagpur",
//       description:
//         "A modern passage POP false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: passage_area3,
//       category: "Passage",
//       title: "Stylish Passage POP Design",
//       alt: "Stylish passage POP false ceiling design by Karma Construction in Nagpur",
//       description:
//         "A stylish passage POP false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: passage_area4,
//       category: "Passage",
//       title: "Minimalist Passage POP Design",
//       alt: "Minimalist passage POP false ceiling design by Karma Construction in Nagpur",
//       description:
//         "A minimalist passage POP false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: passage_area5,
//       category: "Passage",
//       title: "Luxurious Passage Ceiling",
//       alt: "Luxurious passage false ceiling design by Karma Construction in Nagpur",
//       description:
//         "A luxurious passage false ceiling design by Karma Construction in Nagpur",
//     },

//     {
//       image: wall_design,
//       category: "Wall Design",
//       title: "Modern Wall POP Design",
//       alt: "Modern wall POP design by Karma Construction in Nagpur",
//     },
//     {
//       image: wall_design1,
//       category: "Wall Design",
//       title: "Elegant Wall POP Design",
//       alt: "Elegant wall POP design by Karma Construction in Nagpur",
//     },
//     {
//       image: wall_design2,
//       category: "Wall Design",
//       title: "Contemporary Wall POP Design",
//       alt: "Contemporary wall POP design by Karma Construction in Nagpur",
//     },
//     {
//       image: wall_design3,
//       category: "Wall Design",
//       title: "Stylish Wall POP Design",
//       alt: "Stylish wall POP design by Karma Construction in Nagpur",
//     },
//     {
//       image: wall_design4,
//       category: "Wall Design",
//       title: "Minimalist Wall POP Design",
//       alt: "Minimalist wall POP design by Karma Construction in Nagpur",
//     },

//     {
//       image: balcony_design1,
//       category: "Balcony",
//       title: "Elegant Balcony PVC Design",
//       alt: "Elegant balcony PVC false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: balcony_design2,
//       category: "Balcony",
//       title: "Contemporary Balcony PVC Design",
//       alt: "Contemporary balcony PVC false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: balcony_design3,
//       category: "Balcony",
//       title: "Stylish Balcony PVC Design",
//       alt: "Stylish balcony PVC false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: balcony_design4,
//       category: "Balcony",
//       title: "Minimalist Balcony PVC Design",
//       alt: "Minimalist balcony PVC false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: balcony_design5,
//       category: "Balcony",
//       title: "Luxurious Balcony PVC Design",
//       alt: "Luxurious balcony PVC false ceiling design by Karma Construction in Nagpur",
//     },
//     {
//       image: balcony_design6,
//       category: "Balcony",
//       title: "Modern Balcony PVC Design",
//       alt: "Modern balcony PVC false ceiling design by Karma Construction in Nagpur",
//     },
//   ];

//   const filteredItems =
//     activeFilter === "All"
//       ? galleryItems
//       : galleryItems.filter((item) => item.category === activeFilter);

//   const openImage = (index) => {
//     setSelectedIndex(index);
//     document.body.style.overflow = "hidden";
//   };

//   const closeModal = () => {
//     setSelectedIndex(null);
//     document.body.style.overflow = "";
//   };

//   const nextImage = () => {
//     setSelectedIndex((current) => {
//       if (current === null || filteredItems.length <= 1) {
//         return current;
//       }

//       return current === filteredItems.length - 1 ? 0 : current + 1;
//     });
//   };

//   const previousImage = () => {
//     setSelectedIndex((current) => {
//       if (current === null || filteredItems.length <= 1) {
//         return current;
//       }

//       return current === 0 ? filteredItems.length - 1 : current - 1;
//     });
//   };

//   useEffect(() => {
//     const handleKeyboard = (event) => {
//       if (selectedIndex === null) {
//         return;
//       }

//       if (event.key === "Escape") {
//         closeModal();
//       }

//       if (event.key === "ArrowRight") {
//         nextImage();
//       }

//       if (event.key === "ArrowLeft") {
//         previousImage();
//       }
//     };

//     document.addEventListener("keydown", handleKeyboard);

//     return () => {
//       document.removeEventListener("keydown", handleKeyboard);
//     };
//   }, [selectedIndex, filteredItems.length]);

//   useEffect(() => {
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, []);

//   const selectedImage =
//     selectedIndex !== null ? filteredItems[selectedIndex] : null;

//   const handleTouchStart = (event) => {
//     setTouchEnd(null);

//     setTouchStart(event.targetTouches[0].clientX);
//   };

//   const handleTouchMove = (event) => {
//     setTouchEnd(event.targetTouches[0].clientX);
//   };

//   const handleTouchEnd = () => {
//     if (!touchStart || !touchEnd) {
//       return;
//     }

//     const distance = touchStart - touchEnd;
//     const minimumSwipeDistance = 50;

//     if (distance > minimumSwipeDistance) {
//       nextImage();
//     }

//     if (distance < -minimumSwipeDistance) {
//       previousImage();
//     }

//     setTouchStart(null);
//     setTouchEnd(null);
//   };

//   const changeCategory = (category) => {
//     setActiveFilter(category);
//     setSelectedIndex(null);

//     document.body.style.overflow = "";
//   };

//   return (
//     <section className="gallery_section">
//       {/* Decorative Background */}

//       <div className="gallery_decor gallery_decor-one"></div>

//       <div className="gallery_decor gallery_decor-two"></div>

//       {/* Main Wrapper */}

//       <div className="gallery_wrap">
//         {/* Header */}

//         <div className="gallery_header">
//           <div className="gallery_eyebrow">
//             <span></span>
//             OUR PROJECTS
//           </div>

//           <h1 className="gallery_heading">
//             Our
//             <span> Work</span>
//           </h1>

//           <p className="gallery_description">
//             Explore our collection of POP false ceiling, interior ceiling and
//             wall design projects completed by Karma Construction in Nagpur.
//           </p>
//         </div>

//         {/* Filters */}

//         <div
//           className="gallery_filters"
//           role="tablist"
//           aria-label="Gallery categories"
//         >
//           {categories.map((category) => (
//             <button
//               key={category}
//               type="button"
//               className={`gallery_filter ${
//                 activeFilter === category ? "gallery_filter-active" : ""
//               }`}
//               onClick={() => changeCategory(category)}
//               aria-pressed={activeFilter === category}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         {/* Gallery */}

//         <div className="gallery_grid">
//           {filteredItems.map((item, index) => (
//             <article
//               className="gallery_card"
//               key={`${item.category}-${index}`}
//               onClick={() => openImage(index)}
//             >
//               <div className="gallery_image-wrapper">
//                 <img
//                   src={item.image}
//                   alt={item.alt}
//                   /*
//                    * First image loads immediately.
//                    * Remaining images use browser-native
//                    * lazy loading.
//                    */
//                   loading={index === 0 ? "eager" : "lazy"}
//                   /*
//                    * First image gets high network priority.
//                    */
//                   fetchPriority={index === 0 ? "high" : "auto"}
//                   /*
//                    * Decode asynchronously.
//                    */
//                   decoding="async"
//                   /*
//                    * Helps prevent layout shift.
//                    */
//                   width="800"
//                   height="600"
//                 />

//                 {/* Overlay */}

//                 <div className="gallery_overlay">
//                   <div className="gallery_overlay-content">
//                     <span className="gallery_category">{item.category}</span>

//                     <h2>{item.title}</h2>

//                     <span className="gallery_view">View Project →</span>
//                   </div>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>

//         {/* Empty State */}

//         {filteredItems.length === 0 && (
//           <div className="gallery_empty">
//             <p>No projects available in this category.</p>
//           </div>
//         )}
//       </div>

//       {selectedImage && (
//         <div
//           className="gallery_modal"
//           role="dialog"
//           aria-modal="true"
//           aria-label="Project image preview"
//           onClick={closeModal}
//           onTouchStart={handleTouchStart}
//           onTouchMove={handleTouchMove}
//           onTouchEnd={handleTouchEnd}
//         >
//           {/* Close */}

//           <button
//             type="button"
//             className="gallery_modal-close"
//             onClick={(event) => {
//               event.stopPropagation();
//               closeModal();
//             }}
//             aria-label="Close image preview"
//           >
//             ×
//           </button>

//           {/* Previous */}

//           {filteredItems.length > 1 && (
//             <button
//               type="button"
//               className="gallery_modal-prev"
//               onClick={(event) => {
//                 event.stopPropagation();
//                 previousImage();
//               }}
//               aria-label="Previous image"
//             >
//               ‹
//             </button>
//           )}

//           {/* Image */}

//           <div
//             className="gallery_modal-image-container"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <img
//               src={selectedImage.image}
//               alt={selectedImage.alt}
//               className="gallery_modal-image"
//               draggable="false"
//               decoding="async"
//             />
//           </div>

//           {/* Next */}

//           {filteredItems.length > 1 && (
//             <button
//               type="button"
//               className="gallery_modal-next"
//               onClick={(event) => {
//                 event.stopPropagation();
//                 nextImage();
//               }}
//               aria-label="Next image"
//             >
//               ›
//             </button>
//           )}

//           {/* Information */}

//           <div
//             className="gallery_modal-info"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <span>{selectedImage.category}</span>

//             <h2>{selectedImage.title}</h2>

//             <p>
//               {selectedIndex + 1} / {filteredItems.length}
//             </p>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }

// export default MainGallery;

import React, { useEffect, useState } from "react";

import "../Styles/mainGallery.css";

import { galleryItems } from "../data/imageholder";

import { preloadImages } from "../utils/imagepreloader";

function MainGallery() {
  const [activeFilter, setActiveFilter] = useState("All");

  const [selectedIndex, setSelectedIndex] = useState(null);

  const [touchStart, setTouchStart] = useState(null);

  const [touchEnd, setTouchEnd] = useState(null);

  // ==========================================================
  // PRELOAD GALLERY IMAGES
  // ==========================================================

  useEffect(() => {
    const imageUrls = galleryItems.map((item) => item.image);

    // Start from image 5.
    // The first 4 images are handled by the browser.
    preloadImages(imageUrls, 4, 4);
  }, []);

  // ==========================================================
  // CATEGORIES
  // ==========================================================

  const categories = [
    "All",
    "Bedroom",
    "Kitchen",
    "Living Room",
    "Passage",
    "Wall Design",
    "Balcony",
  ];

  // ==========================================================
  // FILTER IMAGES
  // ==========================================================

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  // ==========================================================
  // OPEN IMAGE
  // ==========================================================

  const openImage = (index) => {
    setSelectedIndex(index);

    document.body.style.overflow = "hidden";
  };

  // ==========================================================
  // CLOSE MODAL
  // ==========================================================

  const closeModal = () => {
    setSelectedIndex(null);

    document.body.style.overflow = "";
  };

  // ==========================================================
  // NEXT IMAGE
  // ==========================================================

  const nextImage = () => {
    setSelectedIndex((current) => {
      if (current === null || filteredItems.length <= 1) {
        return current;
      }

      return current === filteredItems.length - 1 ? 0 : current + 1;
    });
  };

  // ==========================================================
  // PREVIOUS IMAGE
  // ==========================================================

  const previousImage = () => {
    setSelectedIndex((current) => {
      if (current === null || filteredItems.length <= 1) {
        return current;
      }

      return current === 0 ? filteredItems.length - 1 : current - 1;
    });
  };

  // ==========================================================
  // KEYBOARD CONTROLS
  // ==========================================================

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

  // ==========================================================
  // CLEAN BODY OVERFLOW
  // ==========================================================

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // ==========================================================
  // SELECTED IMAGE
  // ==========================================================

  const selectedImage =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  // ==========================================================
  // TOUCH START
  // ==========================================================

  const handleTouchStart = (event) => {
    setTouchEnd(null);

    setTouchStart(event.targetTouches[0].clientX);
  };

  // ==========================================================
  // TOUCH MOVE
  // ==========================================================

  const handleTouchMove = (event) => {
    setTouchEnd(event.targetTouches[0].clientX);
  };

  // ==========================================================
  // TOUCH END
  // ==========================================================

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

  // ==========================================================
  // CHANGE CATEGORY
  // ==========================================================

  const changeCategory = (category) => {
    setActiveFilter(category);

    setSelectedIndex(null);

    document.body.style.overflow = "";
  };

  // ==========================================================
  // RENDER
  // ==========================================================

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
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding="async"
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

      {/* =====================================================
          MODAL
      ====================================================== */}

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
