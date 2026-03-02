import React from 'react';
import { useCountUp } from '../hooks/useCountUp';
import './PerformanceSection.css';

const StatItem = ({ label, valueStr, targetNumber, suffix = '' }: { label: string, valueStr?: string, targetNumber?: number, suffix?: string }) => {
  if (targetNumber !== undefined) {
    const { count, ref } = useCountUp(targetNumber, 2000);
    return (
      <div className="stat-item" ref={ref}>
        <div className="stat-value text-gradient-neon">
          {count}{suffix}
        </div>
        <div className="stat-label">{label}</div>
      </div>
    );
  }

  return (
    <div className="stat-item">
      <div className="stat-value text-gradient-neon">{valueStr}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const PerformanceSection: React.FC = () => {
  return (
    <section className="performance-section section-padding">
      <div className="container performance-grid">
        {/* Left: Technical Stats Text */}
        <div className="performance-content">
          <h2 className="section-title">
            <span className="text-muted">01 //</span> PURE ADRENALINE
          </h2>
          <h3 className="section-subtitle">Unleash the Beast</h3>
          <p className="section-text">
            Engineered with aerospace-grade carbon fiber and advanced AI stability matrices, 
            this machine delivers unparalleled control at breakneck speeds. 
            Experience zero compromise between aggressive torque and surgical handling.
          </p>
          <div className="tech-specs-list">
            <div className="spec-item">
              <span className="spec-dot" /> Carbon Fiber Frame
            </div>
            <div className="spec-item">
              <span className="spec-dot" /> AI Stability Control
            </div>
          </div>
        </div>

        {/* Right: Animated Numbers */}
        <div className="performance-stats glass-panel">
          <StatItem label="0-100 km/h" valueStr="2.9s" />
          <StatItem label="Engine Power" targetNumber={210} suffix=" HP" />
          <StatItem label="Top Speed" targetNumber={340} suffix=" km/h" />
          <StatItem label="Weight" targetNumber={165} suffix=" kg" />
        </div>
      </div>
    </section>
  );
};

export default PerformanceSection;
