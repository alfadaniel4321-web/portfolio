import React, { useState, useEffect } from "react";
import styleSyncImg from "../assets/style.jpeg";

function Projects() {
  const [mounted, setMounted] = useState(false);
  const [activeLink, setActiveLink] = useState("project");

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const navItems = ["about", "education", "skills", "project", "contact"];

  return (
    <>
      <section id="project" className="page-section">
        <div className="panel-left" />
        <div className="panel-right" />

        <div className="content-wrap">
          <p className={`section-eyebrow ${mounted ? "show" : ""}`}>Projects</p>
          <h2 className={`section-title ${mounted ? "show" : ""}`}>
            Things I've
            <em>built</em>
          </h2>

          <div className={`project-card ${mounted ? "show" : ""}`}>
            <div className="project-img-wrap">
              <img
                src={styleSyncImg}
                alt="Smart Wardrobe System"
                className="project-img"
              />
              <div className="project-img-overlay" />
            </div>

            <div className="project-info">
              <p className="project-tag">AI · Web App</p>
              <h3 className="project-name">
                Smart Wardrobe
                <em>System</em>
              </h3>
              <p className="project-desc">
                An AI-based wardrobe management system that intelligently
                suggests outfits based on your wardrobe collection, weather,
                and personal style preferences.
              </p>
              <div className="tech-list">
                <span className="tech-pill">Django</span>
                <span className="tech-pill">HTML</span>
                <span className="tech-pill">CSS</span>
                <span className="tech-pill">Python</span>
              </div>
              <a
                href="https://github.com/alfadaniel4321-web/django_project"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub →
              </a>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

export default Projects;