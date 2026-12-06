import React from 'react';
import { FiArrowUp } from 'react-icons/fi';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-copy">
          © {new Date().getFullYear()} Bharath G P. Built with React, Framer Motion &amp; Three.js.
        </p>
        <a href="#home" className="back-to-top" aria-label="Back to top">
          Back to top <FiArrowUp />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
