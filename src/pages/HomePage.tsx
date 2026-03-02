import React from 'react';
import Hero from '../components/Hero';
import PerformanceSection from '../components/PerformanceSection';
import TechnologySection from '../components/TechnologySection';
import GallerySection from '../components/GallerySection';
import CtaSection from '../components/CtaSection';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <PerformanceSection />
      <TechnologySection />
      <GallerySection />
      <CtaSection />
    </>
  );
};

export default HomePage;
