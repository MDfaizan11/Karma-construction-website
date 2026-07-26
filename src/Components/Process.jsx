import React from "react";
import "../Styles/process.css";

const steps = [
  { title: "Site Visit", desc: "We measure your space and understand your lighting needs." },
  { title: "Design", desc: "You get a 2D layout and material plan before we quote." },
  { title: "Quotation", desc: "One fixed price — no surprise additions mid-project." },
  { title: "Installation", desc: "Our own team installs, wires, and finishes on schedule." },
  { title: "Handover", desc: "Final cleanup, quality check, and warranty card handover." },
];

function Process() {
  return (
    <section className="process_section" id="process">
      <div className="process_wrap">
        <span className="process_eyebrow">How It Works</span>
        <h2 className="process_heading">From Site Visit To Switch-On</h2>

        <div className="process_row">
          {steps.map((s, i) => (
            <div className="process_step" key={i}>
              <div className="process_dot">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="process_step-title">{s.title}</h3>
              <p className="process_step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;