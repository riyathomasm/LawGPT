import React from "react";
import "../style/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo / Title */}
        <div className="footer-brand">
          <h2>LAW GPT</h2>
          <p>Your trusted AI legal assistant</p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <p>Email: support@lawgpt.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} LAW GPT. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
