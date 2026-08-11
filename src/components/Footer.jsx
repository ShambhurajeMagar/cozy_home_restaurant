import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <h3 className="footer-logo">Little Cozy Home</h3>
        <p className="footer-tagline">
          Made with warm food, slow evenings & slightly too much cinnamon.
        </p>
        
        <div className="footer-links">
          <a href="#menu">Menu</a>
          <span className="dot">·</span>
          <a href="#story">Our Story</a>
          <span className="dot">·</span>
          <a href="#inside">Come Over</a>
          <span className="dot">·</span>
          <a href="#instagram">Instagram</a>
        </div>
        
        <div className="footer-note handwritten">
          See you around the little table.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
