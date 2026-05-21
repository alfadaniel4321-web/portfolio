import React, { useState, useEffect } from "react";

function Education() {
  const [mounted, setMounted] = useState(false);
  const [activeLink, setActiveLink] = useState("education");

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const navItems = ["about", "education", "skills", "project", "contact"];

  return (
    <>
      <section id="education" className="page-section">
        <div className="panel-left" />
        <div className="panel-right" />

        <div className="content-wrap">
          <p className={`section-eyebrow ${mounted ? "show" : ""}`}>Education</p>
          <h2 className={`section-title ${mounted ? "show" : ""}`}>
            Where I'm
            <em>learning</em>
          </h2>

          <div className={`edu-timeline ${mounted ? "show" : ""}`}>
            <div className="edu-item">
              <div className="edu-dot" />
              <p className="edu-year">2024 – 2027</p>
              <h3 className="edu-degree">Diploma in Computer Engineering</h3>
              <p className="edu-institution">
                Government Women's Polytechnic College, Kaimanam
              </p>
              <p className="edu-desc">
                Core focus on programming fundamentals, computer networks,
                web development, and real-world project building.
              </p>
              <span className="edu-badge">Current</span>
            </div>


          </div>
        </div>
      </section>

    </>
  );
}

export default Education;