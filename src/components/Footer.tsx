import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">The Bake bar</h3>
            <p className="footer-tagline">Catching Sweet Delights</p>
            <p className="footer-description">
              Creating memorable moments with our freshly baked cakes and pastries. 
              Made with love, served with a smile.
            </p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>📍 123 Sweet Street, Bakery Lane</p>
              <p>📞 +91 98765 43210</p>
              <p>✉️ hello@thebakebar.com</p>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">Instagram</a>
              <a href="#" className="social-link">Twitter</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 The Bake bar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;