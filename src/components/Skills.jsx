import React, { useRef, useState, useEffect } from "react";

function Skills() {
  const skillsRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [activeLink, setActiveLink] = useState("skills");

  const skills = [
    { name: "HTML",       icon: "🌐", level: 85 },
    { name: "CSS",        icon: "🎨", level: 80 },
    { name: "JavaScript", icon: "⚡", level: 65 },
    { name: "React",      icon: "⚛️", level: 60 },
    { name: "Python",     icon: "🐍", level: 70 },
    { name: "Django",     icon: "🚀", level: 55 },
  ];

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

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

  const navItems = ["about", "education", "skills", "project", "contact"];

  return (
    <>
  

      <section id="skills" className="plain-section" ref={skillsRef}>

        <div className="content-wrap">
          <p className={`section-eyebrow ${mounted ? "show" : ""}`}>Proficiencies</p>
          <h2 className={`section-title ${mounted ? "show" : ""}`}>
            Tools I
            <em>work with</em>
          </h2>

          <div className={`skills-grid ${mounted ? "show" : ""}`}>
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <div className="skill-header">
                  <span className="skill-name">{skill.icon} {skill.name}</span>
                  <span className="skill-pct">{skill.level}%</span>
                </div>
                <div className="skill-track">
                  <div className="skill-bar-fill" data-level={skill.level} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Skills;