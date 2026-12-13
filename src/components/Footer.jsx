
import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
  FaMailBulk,
  FaMailchimp,
  FaEnvelope
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-logo">
          Praveen<span> T.</span>
        </div>

        <p>
          Frontend Developer passionate about
          building modern and responsive websites.
        </p>

        <div className="footer-social">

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

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Praveen.
            All Rights Reserved.
          </p>

          <a href="#home" className="back-to-top">
            <FaArrowUp />
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
