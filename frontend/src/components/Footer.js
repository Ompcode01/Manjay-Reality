import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiLinkedin, FiFacebook, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">✦</span>
              <span>Manjay<span style={{color:'var(--gold)'}}>Reality</span></span>
            </div>
            <p className="footer-tagline">
              Where luxury meets legacy. India's most curated real-estate experience for those who demand the extraordinary.
            </p>
            <div className="footer-social">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><FiTwitter /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FiFacebook /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/listings">All Listings</Link></li>
              <li><Link to="/listings?status=For Sale">Properties for Sale</Link></li>
              <li><Link to="/listings?status=For Rent">Properties for Rent</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Property Types</h4>
            <ul>
              <li><Link to="/listings?type=Apartment">Apartments</Link></li>
              <li><Link to="/listings?type=Villa">Villas</Link></li>
              <li><Link to="/listings?type=Penthouse">Penthouses</Link></li>
              <li><Link to="/listings?type=Bungalow">Bungalows</Link></li>
              <li><Link to="/listings?type=Studio">Studio Lofts</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <FiMapPin size={14} />
                <span>301, Prestige Tower, Bandra West, Mumbai - 400050</span>
              </li>
              <li>
                <FiPhone size={14} />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li>
                <FiMail size={14} />
                <a href="mailto:hello@manjayreality.com">hello@manjayreality.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Manjay Reality. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
