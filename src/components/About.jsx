
import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        <div className="about-left">
          <div className="about-image">
            <div className="image-placeholder">
              PT
            </div>
          </div>
        </div>

        <div className="about-right">

          <p className="section-subtitle">ABOUT ME</p>

          <h2>
            A Passionate <span>Frontend Developer</span>
          </h2>

          <p>
            I'm Praveen, a Frontend Developer with
            10+ years of experience in designing and
            developing responsive, user-friendly websites.
          </p>

          <p>
            I specialize in HTML, CSS, JavaScript,
            React.js, WordPress and Elementor.
            I enjoy building modern web interfaces,
            improving website performance and creating
            great user experiences.
          </p>

          <div className="about-details">
            <div>
              <strong>10+</strong>
              <span>Years Experience</span>
            </div>

            <div>
              <strong>3+</strong>
              <span>Years React Experience</span>
            </div>
          </div>

          <a href="/resume.pdf" className="btn-primary" download>
            Download Resume
          </a>

        </div>

      </div>

    </section>
  );
}

export default About;
