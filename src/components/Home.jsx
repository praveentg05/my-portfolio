
import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope
} from "react-icons/fa";

import "./Home.css";

function Home() {
  return (
    <section className="home" id="home">

      <div className="home-container">

        <div className="home-content">

          <p className="home-subtitle">
            HELLO, I'M
          </p>

          <h1>
            Praveen <span>T.</span>
          </h1>

          <h2>
            Frontend Developer
          </h2>

          <p className="home-description">
            I'm a passionate Frontend Developer with
            10+ years of experience building responsive
            and user-friendly websites using HTML, CSS,
            JavaScript, React.js and WordPress.
          </p>

          <div className="home-buttons">

            <a href="#projects" className="btn-primary">
              View My Work
            </a>

            <a
              href="/resume.pdf"
              className="btn-outline"
              download
            >
              Download Resume
            </a>

          </div>

          <div className="home-social">

            <a href="https://github.com/praveentg05" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/praveen-t-4386ab213/" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>

            <a href="mailto:tg.praveenece@gmail.com" target="_blank" rel="noreferrer">
              <FaEnvelope />
            </a>

          </div>

        </div>

        <div className="home-image">

          <div className="image-circle">
            <img
              src="/images/profile.jpg"
              alt="Praveen - Frontend Developer"
            />
          </div>

        </div>

      </div>

    </section>
  );
}

export default Home;
