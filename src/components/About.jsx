import React, { useState, useEffect } from "react";

function About() {
  const [mounted, setMounted] = useState(false);
  const [activeLink, setActiveLink] = useState("about");

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const navItems = ["about", "education", "skills", "project", "contact"];

  const stats = [
    { value: "6+",  label: "Skills Learned" },
    { value: "1+",  label: "Projects Built" },
    { value: "3yr", label: "Diploma Program" },
    { value: "∞",   label: "Curiosity" },
  ];

  return (
    <>
  
      <section id="about" className="plain-section">

        <div className="content-wrap">
          <div className="about-grid">
            <div>
              <p className={`section-eyebrow ${mounted ? "show" : ""}`}>About Me</p>
              <h2 className={`section-title ${mounted ? "show" : ""}`}>
                Passionate
                <em>about the web</em>
              </h2>
              <p className={`section-body ${mounted ? "show" : ""}`}>
                I am Alfa Daniel from Charumood, Kerala. Currently pursuing a
                Diploma in Computer Engineering at Government Women's Polytechnic
                College, Kaimanam. I love web development and building real-world
                projects that solve actual problems.
              </p>
            </div>

            <div className={`stats-grid ${mounted ? "show" : ""}`}>
              {stats.map((s) => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;