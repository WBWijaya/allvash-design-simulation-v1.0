import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_IDENTITY } from '../../data/brandData';

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-siliconGray bg-cleanroom">
      <div className="mx-auto max-w-studio px-5 py-16 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={BRAND_IDENTITY.logoTransparent}
                alt="Allvash mark"
                className="h-8 w-8 object-contain"
              />
              <span className="font-display text-2xl font-semibold tracking-tight text-pureblack">
                {BRAND_IDENTITY.name}
              </span>
            </div>
            <p className="mt-4 font-display text-xl font-medium tracking-tight text-pureblack sm:text-2xl">
              {BRAND_IDENTITY.footerStatement}
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slateMetal">
              Design &amp; Silicon Simulation Architecture. Editorial identity showcase and interactive 3D semiconductor laboratory.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium text-slateMetal">
            <button
              type="button"
              onClick={() => onNavigate('showcase', 'overview')}
              className="transition-colors hover:text-pureblack"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => onNavigate('showcase', 'identity')}
              className="transition-colors hover:text-pureblack"
            >
              Identity
            </button>
            <button
              type="button"
              onClick={() => onNavigate('showcase', 'showcase')}
              className="transition-colors hover:text-pureblack"
            >
              Showcase
            </button>
            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="inline-flex items-center gap-1 rounded-full border border-carbon bg-carbon px-4 py-1.5 text-cleanroom transition-opacity hover:opacity-90"
            >
              3D Chip Lab
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-siliconGray pt-6 font-mono text-[11px] uppercase tracking-wider text-slateMetal sm:flex-row">
          <span>Allvash — Design Simulation Architecture</span>
          <span>Silicon Identity &amp; 3D Semiconductor Lab</span>
        </div>
      </div>
    </footer>
  );
}
