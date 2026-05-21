import React, { useState, useEffect } from "react";

function Education() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="education" className="page-section">
      <div className="panel-left" />
      <div className="panel-right" />

      <div className="content-wrap">
        <div className={`education-layout ${mounted ? "show" : ""}`}>

          {/* LEFT — sticky heading */}
          <div className="education-left">
            <p className="section-eyebrow" style={{ opacity: 1, transform: "none" }}>
              Education
            </p>
            <h2
              className="section-title"
              style={{ opacity: 1, transform: "none", color: "#1a4d2e" }}
            >
              Where I'm <em>learning</em>
            </h2>
          </div>

          {/* RIGHT — timeline */}
          <div className="education-right">
            <div className="edu-item">
              <div className="edu-dot" />
              <p className="edu-year">2024 – 2027</p>
              <h3 className="edu-degree">Diploma in Computer Engineering</h3>
              <p className="edu-institution">
                Govt. Women's Polytechnic College, Kaimanam
              </p>
              <p className="edu-desc">
                Core focus on programming fundamentals, computer networks,
                web development, and real-world project building.
              </p>
              <span className="edu-badge">Current</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Education;