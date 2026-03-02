import React from 'react';
import { Cpu, Activity, Zap } from 'lucide-react';
import './TechnologySection.css';

const TechnologySection: React.FC = () => {
  const features = [
    {
      id: 1,
      icon: <Activity size={32} />,
      title: 'Adaptive AI Suspension',
      description: 'The onboard neural engine recalculates dampening forces 1000 times per second, adapting to road topography instantly to deliver a ride that defies gravity.',
      glowColor: 'var(--neon-red-glow)'
    },
    {
      id: 2,
      icon: <Zap size={32} />,
      title: 'Real-time Telemetry',
      description: 'Fighter-jet inspired HUD integrated directly into the visor provides instantaneous lateral G-force, tire temperature, and aerodynamic coefficient metrics.',
      glowColor: 'var(--electric-blue-glow)'
    },
    {
      id: 3,
      icon: <Cpu size={32} />,
      title: 'Intelligent Ride Mode',
      description: 'Machine learning analyzes your riding posture and throttle response, automatically customizing engine mapping for individual circuit domination.',
      glowColor: 'var(--neon-red-glow)'
    }
  ];

  return (
    <section className="technology-section section-padding">
      <div className="container">
        <div className="tech-header text-center">
          <h2 className="section-title">
            <span className="text-muted">02 //</span> THE NEURAL CORE
          </h2>
          <h3 className="section-subtitle">Cognitive Hardware</h3>
        </div>

        <div className="cards-grid">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="tech-card glass-panel"
            >
              <div 
                className="card-glow" 
                style={{ background: `radial-gradient(circle at 50% -20%, ${feature.glowColor} 0%, transparent 60%)` }}
              />
              <div className="card-icon">
                {feature.icon}
              </div>
              <h4 className="card-title text-gradient-neon">{feature.title}</h4>
              <p className="card-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;
