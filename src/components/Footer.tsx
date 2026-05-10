
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer-obsidian">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <h2 className="footer-logo">ELEVATE</h2>
            <p className="brand-tagline">ENHANCE YOUR ATTITUDE</p>
            <div className="social-links">
              <a href="#" className="social-icon">IN</a>
              <a href="#" className="social-icon">TW</a>
              <a href="#" className="social-icon">FB</a>
            </div>
          </div>
          
          <div className="footer-col">
            <h3>CUSTOMER SERVICE</h3>
            <ul>
              <li><Link to="/track">Track Order</Link></li>
              <li><Link to="/">Return & Exchange Policy</Link></li>
              <li><Link to="/">Shipping Information</Link></li>
              <li><Link to="/">Size Guide</Link></li>
              <li><Link to="/">FAQ</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>EXPLORE MORE</h3>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/">Store Locations</Link></li>
              <li><Link to="/">- Sitra</Link></li>
              <li><Link to="/">- Salem</Link></li>
              <li><Link to="/">Careers</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>CONTACT INFO</h3>
            <ul className="contact-info">
              <li>
                <Mail size={16} />
                <a href="mailto:support@elevate.in">support@elevate.in</a>
              </li>
              <li>Available Mon-Sat, 10 AM - 7 PM</li>
            </ul>
            <div className="newsletter">
              <h4>JOIN THE CLUB</h4>
              <div className="newsletter-input">
                <input type="email" placeholder="Email Address" />
                <button>→</button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ELEVATE. All Rights Reserved.</p>
          <div className="footer-legal">
            <Link to="/">Privacy Policy</Link>
            <Link to="/">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
