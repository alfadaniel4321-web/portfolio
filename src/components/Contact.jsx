import React, { useState, useEffect } from "react";

function Contact() {

  const [mounted, setMounted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);

    return () => clearTimeout(t);
  }, []);

  /* form input */

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  /* form submit */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }

    console.log(form);

    setSent(true);

    setForm({
      name: "",
      email: "",
      message: "",
    });

    setTimeout(() => {
      setSent(false);
    }, 3000);
  };

  return (
    <>
      <section id="contact" className="plain-section">

        <div className="content-wrap">

          {/* Title */}

          <p className={`section-eyebrow ${mounted ? "show" : ""}`}>
            Contact
          </p>

          <h2 className={`section-title ${mounted ? "show" : ""}`}>
            Let's
            <em>connect</em>
          </h2>

          {/* Grid */}

          <div className={`contact-grid ${mounted ? "show" : ""}`}>

            {/* LEFT SIDE */}

            <div>

              <div className="contact-item">

                <div className="contact-icon">
                  ✉️
                </div>

                <div>
                  <p className="contact-label">
                    Email
                  </p>

                  <p className="contact-value">
                    alfadaniel.4321@gmail.com
                  </p>
                </div>

              </div>

              <div className="contact-item">

                <div className="contact-icon">
                  📞
                </div>

                <div>
                  <p className="contact-label">
                    Phone
                  </p>

                  <p className="contact-value">
                    +91 XXXXX XXXXX
                  </p>
                </div>

              </div>

              <div className="contact-item">

                <div className="contact-icon">
                  📍
                </div>

                <div>
                  <p className="contact-label">
                    Location
                  </p>

                  <p className="contact-value">
                    Charumood, Kerala
                  </p>
                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}

            <div>

              {/* CONTACT FORM */}

              <form
                onSubmit={handleSubmit}
                className="contact-form"
              >

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  className="contact-input"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={handleChange}
                  className="contact-input"
                />

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                  value={form.message}
                  onChange={handleChange}
                  className="contact-input"
                />

                <button
                  type="submit"
                  className="contact-btn"
                >
                  Send Message
                </button>

                {sent && (
                  <p className="success-msg">
                    Message Sent Successfully ✓
                  </p>
                )}

              </form>

              {/* SOCIAL LINKS */}

              <div style={{ marginTop: "24px" }}>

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

        </div>

      </section>
    </>
  );
}

export default Contact;