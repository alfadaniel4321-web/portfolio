import React, { useRef, useState, useEffect } from "react";
import profile from "../assets/p12.png";

function Home() {
  const skills = [
    { name: "HTML", icon: "🌐", level: 85 },
    { name: "CSS", icon: "🎨", level: 80 },
    { name: "JavaScript", icon: "⚡", level: 65 },
    { name: "React", icon: "⚛️", level: 60 },
    { name: "Python", icon: "🐍", level: 70 },
    { name: "Django", icon: "🚀", level: 55 },
  ];

  const skillsRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  /* mount animation */
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  /* skill bars */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".skill-bar-fill").forEach((bar) => {
              bar.style.width = bar.dataset.level + "%";
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (skillsRef.current) observer.observe(skillsRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <header id="about" className="hero-section">
        <div className="panel-left" />
        <div className="panel-right" />

        <div className="hero-left">
          <p className={`hero-eyebrow ${mounted ? "show" : ""}`}>
            Computer Engineering Student
          </p>

          <h1 className={`hero-title ${mounted ? "show" : ""}`}>
            Hi, I'm
            <em>Alfa Daniel</em>
          </h1>

          <p className={`hero-tagline ${mounted ? "show" : ""}`}>
            Coding Enthusiast · Python Learner · Web Developer
          </p>

          <div className={`hero-cta ${mounted ? "show" : ""}`}>
            <a href="#project" className="btn-primary">
              <span className="play-tri" />
              View Projects
            </a>

            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>
          </div>
        </div>

        <div className={`hero-image-wrap ${mounted ? "show" : ""}`}>
          <img src={profile} alt="Alfa Daniel" className="hero-img" />
        </div>

        <div className="hero-right">
          <div className={`hero-right-text ${mounted ? "show" : ""}`}>
            <p>
              Computer Engineering student passionate about web development,
              creative coding, and learning modern technologies. Always exploring
              new ideas and building innovative projects.
            </p>
          </div>
        </div>
      </header>

      <div className="bottom-nav">
        <a href="#home">← Home</a>
        <a href="#contact">contact me →</a>
      </div>
    </>
  );
}

export default Home;