import React from 'react';
import { Link } from 'react-router-dom';
import './ExplorePage.css';

const categories = [
  { id: '125cc', name: '125CC', description: 'Urban Agility. Lightweight precision for city domination.', glowColor: 'rgba(255, 255, 255, 0.4)' },
  { id: '150cc', name: '150CC', description: 'Dynamic Commuter. Balanced power and efficiency.', glowColor: 'rgba(255, 255, 255, 0.4)' },
  { id: '200cc', name: '200CC', description: 'Street Fighter. Aggressive styling with punchy torque.', glowColor: 'var(--electric-blue-glow)' },
  { id: '350cc', name: '350CC (Retro)', description: 'Classic Heritage. Timeless design meets modern engineering.', glowColor: 'rgba(218, 165, 32, 0.5)' }, // Gold/Warm
  { id: '650cc', name: '650CC', description: 'Highway Cruiser. Effortless long-distance performance.', glowColor: 'var(--electric-blue-glow)' },
  { id: '1000cc', name: '1000CC (Super Sports)', description: 'Track Weapon. Uncompromised aerodynamic hyper-performance.', glowColor: 'var(--neon-red-glow)' }
];

const ExplorePage: React.FC = () => {
  return (
    <div className="explore-page animate-fade-in-up">
      <div className="explore-header text-center">
        <h1 className="explore-title text-gradient">CHOOSE YOUR WEAPON</h1>
        <p className="explore-subtitle text-muted">Select a class to discover specific models.</p>
      </div>
      
      <div className="container">
        <div className="category-grid">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              to={`/explore/${category.id}`} 
              className="category-card glass-panel"
            >
              <div 
                className="category-glow" 
                style={{ background: `radial-gradient(circle at center, ${category.glowColor} 0%, transparent 70%)` }}
              />
              <div className="category-content">
                <h2 className="category-name">{category.name}</h2>
                <p className="category-desc text-muted">{category.description}</p>
                <div className="explore-link-text">VIEW MODELS &rarr;</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
