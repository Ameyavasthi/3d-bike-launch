import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Scene3D from './Scene3D';
import './Hero.css';

const Hero: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Slight delay for fade-in effect
    const timeout = setTimeout(() => {
      setLoaded(true);
    }, 100);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="hero-section">
      <Scene3D />
      
      <div className="hero-background-image" />
      <div className="hero-overlay" />
      
      <div className={`hero-content ${loaded ? 'visible' : ''}`}>
        <h1 className="hero-headline text-gradient">
          <span className="headline-line animate-slide-up">ENGINEERED</span>
          <br/>
          <span className="headline-line animate-slide-up delay-1 text-gradient-neon">FOR DOMINANCE</span>
        </h1>
        
        <p className="hero-subtext animate-fade-in delay-2">
          Precision. Power. Performance.
        </p>
        
        <Link to="/explore" className="cta-button animate-fade-in delay-3" style={{textDecoration: 'none'}}>
          Explore the Machine
          <div className="cta-glow" />
        </Link>
      </div>
    </section>
  );
};

export default Hero;
