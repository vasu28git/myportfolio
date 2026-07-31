import React from 'react';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <h3 className="footer-brand">
          Vasu<span className="dot">.</span>
        </h3>
        <p className="footer-copy">
          © 2024 Vasu Vigneshwaran P. All rights reserved.
        </p>
        <div className="footer-socials">
          <a 
            href="mailto:vasuvignesh28@gmail.com" 
            className="footer-social-link"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="footer-social-link"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="footer-social-link"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
