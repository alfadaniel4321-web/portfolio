import react from "react";

import React, { useState, useEffect } from "react";

function Contact() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <section id="contact" className="plain-section">
        <div className="content-wrap">

          <p className={`section-eyebrow ${mounted ? "show" : ""}`}>
            Contact
          </p>

          <h2 className={`section-title ${mounted ? "show" : ""}`}>
            Let's
            <em>connect</em>
          </h2>

          <div className={`contact-grid ${mounted ? "show" : ""}`}>

            {/* Left */}
            <div>
              <div className="contact-item">
                <div className="contact-icon">✉️</div>

                <div>
                  <p className="contact-label">Email</p>

                  <p className="contact-value">
                    alfadaniel.4321@gmail.com
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📞</div>

                <div>
                  <p className="contact-label">Phone</p>

                  <p className="contact-value">
                    +91 XXXXX XXXXX
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📍</div>

                <div>
                  <p className="contact-label">Location</p>

                  <p className="contact-value">
                    Charumood, Kerala
                  </p>
                </div>
              </div>
            </div>

            {/* Right */}
            <div>
              <a
                href="https://github.com/alfadaniel4321-web"
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/alfa-daniel-b6449b332"
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                LinkedIn
              </a>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
