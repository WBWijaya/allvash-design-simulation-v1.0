import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { BRAND_IDENTITY } from './data/brandData';
import ChipSimulatorPage from './pages/ChipSimulatorPage';
import './styles/index.css';

function StandaloneSimulationApp() {
  useSmoothScroll('simulator-standalone');

  return (
    <div className="dark-surface min-h-screen bg-carbon text-cleanroom selection:bg-cleanroom selection:text-carbon">
      <header className="sticky top-0 z-40 border-b border-carbonBorder bg-[#0F1012]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-studio items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_IDENTITY.logoTransparent}
              alt="Allvash mark"
              className="h-6 w-6 object-contain brightness-0 invert"
            />
            <span className="font-display text-base font-semibold tracking-tight text-cleanroom">
              {BRAND_IDENTITY.name}
            </span>
            <span className="hidden rounded-full border border-carbonBorder bg-carbonCard px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-silverMetal sm:inline-block">
              Standalone 3D Simulation
            </span>
          </div>

          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-carbonBorder bg-carbonCard px-3.5 py-1.5 font-mono text-[11px] text-silverMetal transition-colors hover:border-cleanroom hover:text-cleanroom"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Full Brand Site</span>
          </a>
        </div>
      </header>

      <ChipSimulatorPage />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('simulation-root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <StandaloneSimulationApp />
    </MotionConfig>
  </React.StrictMode>
);
