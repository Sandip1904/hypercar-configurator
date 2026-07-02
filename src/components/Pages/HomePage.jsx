import React from 'react';
import HeroSection from '../Hero/HeroSection.jsx';
import FeaturesSection from '../Features/FeaturesSection.jsx';
import GallerySection from '../Gallery/GallerySection.jsx';
import SpecsGrid from '../Specs/SpecsGrid.jsx';

function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <GallerySection />
      <SpecsGrid />
    </>
  );
}

export default HomePage;
