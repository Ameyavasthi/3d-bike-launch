import React from 'react';
import './GallerySection.css';

const GallerySection: React.FC = () => {
  const images = [
    { id: 1, title: 'AERODYNAMIC PROFILE', size: 'large', image: '/images/gallery1.png' },
    { id: 2, title: 'TURBINE INTAKE', size: 'regular', image: '/images/gallery2.png' },
    { id: 3, title: 'HUD INTERFACE', size: 'regular', image: '/images/gallery3.png' },
    { id: 4, title: 'NEON ACCENTS', size: 'large', image: '/images/gallery4.png' },
  ];

  return (
    <section className="gallery-section section-padding">
      <div className="container">
        <h2 className="section-subtitle text-center margin-b">VISUALIZE THE FUTURE</h2>
        
        <div className="gallery-grid">
          {images.map((img) => (
            <div key={img.id} className={`gallery-item ${img.size}`}>
              <div 
                className="image-placeholder" 
                style={{ 
                  backgroundImage: `url(${img.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
              </div>
              <div className="gallery-caption">
                <span className="caption-text">{img.title}</span>
              </div>
              <div className="gallery-overlay" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
