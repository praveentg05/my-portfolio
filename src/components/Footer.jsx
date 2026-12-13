
import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-logo">
          Praveen<span>.</span>
        </div>

        <p>
          Frontend Developer passionate about
          building modern and responsive websites.
        </p>

        <div className="footer-social">

          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>

          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>

          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            <FaInstagram />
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
