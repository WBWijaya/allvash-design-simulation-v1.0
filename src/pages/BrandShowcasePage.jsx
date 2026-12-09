import React from 'react';
import HeroSection from '../components/brand/HeroSection';
import LogoAnatomy from '../components/brand/LogoAnatomy';
import BrandArchiveGallery from '../components/brand/BrandArchiveGallery';
import Footer from '../components/layout/Footer';

export default function BrandShowcasePage({ onNavigate }) {
  return (
    <main>
      <HeroSection onOpenSimulator={() => onNavigate('simulator')} />
      <LogoAnatomy />
      <BrandArchiveGallery />
      <Footer onNavigate={onNavigate} />
    </main>
  );
}
