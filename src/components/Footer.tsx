import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  ArrowUp,
} from "lucide-react";
import "./Footer.css";

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <div className="footer-logo">
                <span className="logo-text">BRIGHTUS</span>
              </div>
              <p className="footer-description">
                Leading the future of professional lighting with innovative LED
                solutions that empower creators worldwide to bring their visions
                to life.
              </p>
              <div className="social-links">
                <a href="#" className="social-link">
                  <Facebook size={20} />
                </a>
                <a href="#" className="social-link">
                  <Twitter size={20} />
                </a>
                <a href="#" className="social-link">
                  <Instagram size={20} />
                </a>
                <a href="#" className="social-link">
                  <Youtube size={20} />
                </a>
              </div>
            </div>

            <div className="footer-section">
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/products">Products</Link>
                </li>
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/services">Services</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="footer-title">Products</h3>
              <ul className="footer-links">
                <li>
                  <a href="#">LED Panels</a>
                </li>
                <li>
                  <a href="#">COB Lights</a>
                </li>
                <li>
                  <a href="#">Tube Lights</a>
                </li>
                <li>
                  <a href="#">Accessories</a>
                </li>
                <li>
                  <a href="#">Rental Equipment</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="footer-title">Contact Info</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <MapPin size={18} />
                  <span>
                    Shop No 03, BR Chawl, Swami Vivekananda Rd Near Star
                    Residency, Gandhi Nagar Society Khajurwari, Jogeshwari West
                    Mumbai, Maharashtra 400102
                  </span>
                </div>
                <div className="contact-item">
                  <Phone size={18} />
                  {/* <span>+1 (555) 123-4567</span> */}
                  <p>+91 7738224810</p>
                </div>
                <div className="contact-item">
                  <Mail size={18} />
                  <span> brightus.lightz@gmail.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; 2025 BrightUs. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>

      <button className="scroll-to-top" onClick={scrollToTop}>
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;
