import React from 'react';
import { Link } from 'react-router-dom';
import './CtaSection.css';

const CtaSection: React.FC = () => {
  return (
    <section className="cta-section section-padding">
      <div className="cta-background">
        <div className="cta-glow-bg" />
      </div>
      
      <div className="container cta-content text-center">
        <h2 className="cta-heading text-gradient">READY TO OWN THE ROAD?</h2>
        <p className="cta-subheading text-muted">A limited number of units are available for the 2026 production run.</p>
        
        <Link to="/explore" className="cta-button-main" style={{textDecoration: 'none'}}>
          Pre-Order Now
          <div className="button-glow-effect" />
        </Link>
      </div>
    </section>
  );
};

export default CtaSection;
