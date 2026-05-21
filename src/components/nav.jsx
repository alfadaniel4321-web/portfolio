import React, { useState, useEffect } from "react";

const NAV_ITEMS = ["about", "education", "skills", "project", "contact"];

function Nav() {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      let current = "";

      NAV_ITEMS.forEach((id) => {
        const el = document.getElementById(id);

        if (el && el.getBoundingClientRect().top <= 100) {
          current = id;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setActive(id);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`pf-nav ${scrolled ? "scrolled" : ""}`}>
        <button
          className="pf-brand"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          Alfa daniel
        </button>

        <ul className="pf-links">
          {NAV_ITEMS.map((id) => (
            <li key={id}>
              <button
                className={`pf-link-btn ${
                  active === id ? "pf-active" : ""
                }`}
                onClick={() => scrollTo(id)}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            </li>
          ))}
        </ul>

        <button
          className={`pf-ham ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`pf-drawer ${menuOpen ? "open" : ""}`}>
        {NAV_ITEMS.map((id) => (
          <button
            key={id}
            className={`pf-drawer-btn ${
              active === id ? "pf-active" : ""
            }`}
            onClick={() => scrollTo(id)}
          >
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </button>
        ))}
      </div>
    </>
  );
}

export default Nav;