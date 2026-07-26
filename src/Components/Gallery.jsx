import React from "react";
import "../Styles/gallery.css";

import g1 from "../assets/985231165414152.jpg";
import g2 from "../assets/2533343537135598.jpg";
import g3 from "../assets/Bed wall design.jpg";
import g4 from "../assets/False Ceiling Designs 🔥🏠.jpg";
import g5 from "../assets/Master bedroom design- Designed by Mona Interiors_.jpg";

const galleryItems = [
  { img: g1, title: "Curved Ring Ceiling", cat: "Bedroom" },
  { img: g2, title: "Square Panel with Wood Ring Light", cat: "Bedroom" },
  { img: g3, title: "Hexagon Cove with Hanging Lights", cat: "Bedroom" },
  { img: g4, title: "Trapezoid Cove Ceiling", cat: "Living Room" },
  { img: g5, title: "Rounded Cove Lounge Ceiling", cat: "Living Room" },
];

function Gallery() {
  return (
    <section className="gallery_section" id="gallery">
      <div className="gallery_wrap">
        <span className="gallery_eyebrow">Our Work</span>
        <h2 className="gallery_heading">Recent Ceiling Designs</h2>
        <p className="gallery_subtext">
          A look at the false ceiling and cove lighting work we've delivered for
          homes across the city.
        </p>

        <div className="gallery_grid">
          {galleryItems.map((item, i) => (
            <div className="gallery_card" key={i}>
              <div className="gallery_img-wrap">
                <img src={item.img} alt={item.title} />
              </div>
              <div className="gallery_info">
                <span className="gallery_cat">{item.cat}</span>
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
