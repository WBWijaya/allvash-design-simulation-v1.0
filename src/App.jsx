import React, { useEffect, useState } from 'react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import ScrollProgress from './components/layout/ScrollProgress';
import Navbar from './components/layout/Navbar';
import BrandShowcasePage from './pages/BrandShowcasePage';
import ChipSimulatorPage from './pages/ChipSimulatorPage';

function getInitialPage() {
  if (typeof window === 'undefined') return 'showcase';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.includes('simulator') || hash.includes('simulator')) {
    return 'simulator';
  }
  return 'showcase';
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [activeSection, setActiveSection] = useState('overview');
  const [pendingSection, setPendingSection] = useState(null);

  useSmoothScroll(activePage);

  useEffect(() => {
    const onPopState = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Track active section smoothly while scrolling on Brand Showcase
  useEffect(() => {
    if (activePage !== 'showcase') return undefined;
    const ids = ['overview', 'identity', 'showcase'];
    const onScroll = () => {
      const y = window.scrollY + 180;
      let current = 'overview';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          current = id;
        }
      });
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activePage]);

  useEffect(() => {
    if (activePage === 'showcase' && pendingSection) {
      const id = pendingSection;
      setPendingSection(null);
      window.setTimeout(() => {
        if (id === 'overview') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activePage, pendingSection]);

  const handleNavigate = (page, sectionId = null) => {
    setActivePage(page);
    if (sectionId) {
      setPendingSection(sectionId);
      setActiveSection(sectionId);
    } else if (page === 'showcase') {
      setActiveSection('overview');
    }
    if (typeof window !== 'undefined' && window.history?.pushState) {
      const targetUrl = page === 'simulator' ? '/#simulator' : '/';
      window.history.pushState({}, '', targetUrl);
    }
  };

  return (
    <div className="min-h-screen bg-cleanroom text-pureblack selection:bg-carbon selection:text-cleanroom">
      <ScrollProgress />
      <Navbar
        activePage={activePage}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />
      {activePage === 'simulator' ? (
        <ChipSimulatorPage />
      ) : (
        <BrandShowcasePage onNavigate={handleNavigate} />
      )}
    </div>
  );
}
