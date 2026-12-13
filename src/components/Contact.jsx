import React, { useState } from "react";
import "./Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult("");

    const data = new FormData(e.target);
    data.append("access_key", "a970fdba-227c-4049-a316-4c1fca60b76d");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data
      });

      const json = await response.json();

      if (json.success) {
        setResult("Message sent successfully! I'll get back to you soon.");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setResult("Something went wrong. Please try again.");
      }
    } catch (error) {
      setResult("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        <p className="section-subtitle">GET IN TOUCH</p>

        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>

        <p className="contact-description">
          Have a project or job opportunity?
          Feel free to get in touch with me.
        </p>

        <div className="contact-wrapper">

          <div className="contact-info">

            <h3>Let's Talk</h3>

            <p>
              I'm always interested in discussing
              new opportunities and exciting projects.
            </p>

            <div className="contact-item">
              <span>📧</span>
              <div>
                <h4>Email</h4>
                <p><a href="mailto:tg.praveenece@gmail.com">tg.praveenece@gmail.com</a></p>
              </div>
            </div>

            <div className="contact-item">
              <span>💼</span>
              <div>
                <h4>LinkedIn</h4>
                <p><a href="https://www.linkedin.com/in/praveen-t-4386ab213?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">Connect with me professionally</a></p>
              </div>
            </div>

            <div className="contact-item">
              <span>📍</span>
              <div>
                <h4>Location</h4>
                <p>Chennai, India</p>
              </div>
            </div>

          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message →"}
            </button>

            {result && <p className="form-result">{result}</p>}

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;