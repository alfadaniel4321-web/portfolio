import React, { useState, useEffect } from "react";

const NAV_ITEMS = ["about", "education", "skills", "project", "contact"];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 100);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      let current = "";
      NAV_ITEMS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) current = id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;500&family=DM+Sans:wght@300;400&display=swap');

        .nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 999;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 52px;
          transition: transform 0.6s cubic-bezier(0.22,1,0.36,1),
                      opacity 0.6s ease,
                      background 0.5s ease,
                      backdrop-filter 0.5s ease,
                      border-color 0.5s ease;
        }
        .nav.scrolled {
          background: rgba(13, 31, 20, 0.88);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .nav-brand {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 300;
          letter-spacing: 5px;
          text-transform: lowercase;
          color: #f0fdf4;
          cursor: pointer;
          background: none;
          border: none;
          transition: color 0.3s;
        }
        .nav-brand:hover { color: #a7f3d0; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 4px;
          list-style: none;
          margin: 0; padding: 0;
        }

        .nav-btn {
          position: relative;
          background: none;
          border: none;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.67rem;
          font-weight: 400;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.45);
          cursor: pointer;
          padding: 8px 16px;
          transition: color 0.3s ease;
          overflow: hidden;
          opacity: 0;
          animation: fadeDown 0.5s ease forwards;
        }
        .nav-btn::after {
          content: '';
          position: absolute;
          bottom: 0; left: 50%; right: 50%;
          height: 1px;
          background: #a7f3d0;
          transition: left 0.35s ease, right 0.35s ease;
        }
        .nav-btn:hover,
        .nav-btn.active { color: #f0fdf4; }
        .nav-btn:hover::after,
        .nav-btn.active::after { left: 16px; right: 16px; }

        .nav-btn:nth-child(1) { animation-delay: 0.15s; }
        .nav-btn:nth-child(2) { animation-delay: 0.22s; }
        .nav-btn:nth-child(3) { animation-delay: 0.29s; }
        .nav-btn:nth-child(4) { animation-delay: 0.36s; }
        .nav-btn:nth-child(5) { animation-delay: 0.43s; }

        @keyframes fadeDown {
          from { opacity:0; transform: translateY(-10px); }
          to   { opacity:1; transform: translateY(0); }
        }

        .nav-ham {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }
        .nav-ham span {
          display: block;
          height: 1px;
          width: 24px;
          background: #f0fdf4;
          transition: transform 0.35s ease, opacity 0.35s ease;
        }
        .nav-ham.open span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
        .nav-ham.open span:nth-child(2) { opacity: 0; }
        .nav-ham.open span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

        .nav-drawer {
          position: fixed;
          top: 68px; left: 0; right: 0;
          background: rgba(13, 31, 20, 0.97);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          z-index: 998;
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.45s cubic-bezier(0.4,0,0.2,1);
        }
        .nav-drawer.open { max-height: 320px; }

        .drawer-btn {
          display: block;
          width: 100%;
          padding: 16px 28px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.7rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.45);
          background: none;
          border: none;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          text-align: left;
          cursor: pointer;
          transition: color 0.3s, padding-left 0.3s;
        }
        .drawer-btn:hover { color: #f0fdf4; padding-left: 36px; }
        .drawer-btn.active { color: #a7f3d0; padding-left: 36px; }

        @media (max-width: 768px) {
          .nav { padding: 0 24px; }
          .nav-links { display: none; }
          .nav-ham { display: flex; }
        }
      `}</style>

      <nav
        className={`nav ${scrolled ? "scrolled" : ""}`}
        style={{
          transform: mounted ? "translateY(0)" : "translateY(-100%)",
          opacity: mounted ? 1 : 0,
        }}
      >
        <button
          className="nav-brand"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          alfa daniel
        </button>

        <ul className="nav-links">
          {NAV_ITEMS.map((id) => (
            <li key={id}>
              <button
                className={`nav-btn ${active === id ? "active" : ""}`}
                onClick={() => scrollTo(id)}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            </li>
          ))}
        </ul>

        <button
          className={`nav-ham ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`nav-drawer ${menuOpen ? "open" : ""}`}>
        {NAV_ITEMS.map((id) => (
          <button
            key={id}
            className={`drawer-btn ${active === id ? "active" : ""}`}
            onClick={() => scrollTo(id)}
          >
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </button>
        ))}
      </div>
    </>
  );
}