import React from 'react';
import { Twitter, Instagram, Youtube } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer text-center">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo text-gradient-neon">VELOCITY</div>
          
          <div className="social-links">
            <a href="#" className="social-icon"><Twitter size={24} /></a>
            <a href="#" className="social-icon"><Instagram size={24} /></a>
            <a href="#" className="social-icon"><Youtube size={24} /></a>
          </div>
          
          <div className="footer-copy text-muted">
            &copy; {new Date().getFullYear()} Velocity Advanced Aeronautics. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
