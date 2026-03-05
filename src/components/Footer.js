import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* About Section */}
          <div className="footer-section">
            <h3>About Us</h3>
            <p className="footer-tagline"> Empowering individuals to understand themselves better and reach their full potential.</p>
          </div>

          {/* Explore Section */}
          <div className="footer-section">
            <h3>Explore</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/tests">Browse Tests</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/">My Results</Link></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          {/* Connect Section */}
          <div className="footer-section">
            <h3>Connect</h3>
            <ul className="footer-links">
              <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="mailto:support@careerapp.com">Contact Us</a></li>
            </ul>
          </div>

          {/* Legal Section */}
          <div className="footer-section">
            <h3>Legal</h3>
            <ul className="footer-links">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
              <li><a href="#disclaimer">Disclaimer</a></li>
              <li><a href="#accessibility">Accessibility</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; 2025 Career App. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
