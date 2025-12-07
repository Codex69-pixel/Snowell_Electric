import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="snowell-footer">
      <div className="footer-content">
        <div className="footer-left">
          <h3>Snowell Electric</h3>
          <p className="tagline">Professional Electrical Services</p>
          <p className="license">Licensed, Bonded & Insured</p>
        </div>
        
        <div className="footer-center">
          <div className="contact-info">
            <p><span className="icon">📞</span> (123) 456-7890</p>
            <p><span className="icon">✉️</span> info@snowellelectric.com</p>
            <p><span className="icon">📍</span> 49-26 Muthaiga Ave, Nairobi
MA 02139,Kenya</p>
          </div>
        </div>
        
        <div className="footer-right">
          <p className="emergency">24/7 Emergency Service</p>
          <p className="hours">Mon-Fri: 8AM-6PM</p>
          <a href="/contact" className="contact-link">Contact Form →</a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} Snowell Electric. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;