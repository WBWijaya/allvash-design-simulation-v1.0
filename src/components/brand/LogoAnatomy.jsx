import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '../../hooks/useSmoothScroll';
import {
  BRAND_IDENTITY,
  LOGO_ANATOMY_PARTS,
  LOGO_SPECIMEN_TABS,
} from '../../data/brandData';

export default function LogoAnatomy() {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState('anatomy');
  const [selectedPartId, setSelectedPartId] = useState(LOGO_ANATOMY_PARTS[0].id);

  const selectedPart =
    LOGO_ANATOMY_PARTS.find((p) => p.id === selectedPartId) || LOGO_ANATOMY_PARTS[0];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      // Subtle scroll-linked scale on the logo blueprint stage (never opacity: 0)
      gsap.fromTo(
        '.anatomy-stage-frame',
        { scale: 0.96, y: 20 },
        {
          scale: 1,
          y: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'bottom 30%',
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeSpecimen =
    LOGO_SPECIMEN_TABS.find((t) => t.id === activeTab) || LOGO_SPECIMEN_TABS[0];

  return (
    <section
      id="identity"
      ref={sectionRef}
      className="dark-surface border-b border-carbonBorder bg-carbon py-20 text-cleanroom lg:py-28"
    >
      <div className="mx-auto max-w-studio px-5 sm:px-8">
        {/* Clean Header — Zero Unnecessary Numbered Eyebrows */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="section-h2 font-semibold text-cleanroom">
              Three Geometric Primitives.
              <br />
              Zero Arbitrary Decoration.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-silverMetal">
              Inspect the exact geometry of the official Allvash symbol alongside its original rationale and early graphite construction sketches.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Logo Specimen Views"
          >
            {LOGO_SPECIMEN_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-cleanroom bg-cleanroom text-pureblack'
                    : 'border-carbonBorder bg-carbonCard text-silverMetal hover:border-silverMetal hover:text-cleanroom'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Anatomy Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Blueprint / Specimen Stage */}
          <div className="anatomy-stage-frame lg:col-span-7 will-change-transform">
            <div className="relative overflow-hidden rounded-bento border border-carbonBorder bg-[#0F1012] pattern-grid-dark">
              {activeTab === 'anatomy' ? (
                <div className="relative mx-auto aspect-square max-h-[500px] w-full max-w-[500px] p-6 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 border border-dashed border-white/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-6 bottom-6 w-px bg-white/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-6 right-6 h-px bg-white/10"
                  />

                  {/* Official Master Brand Mark — 100% Identical */}
                  <img
                    src={BRAND_IDENTITY.logoTransparent}
                    alt="Official Allvash Brand Symbol"
                    className="relative z-10 h-full w-full select-none object-contain brightness-0 invert"
                  />

                  {/* Precision Architectural Callout Lines & Target Rings */}
                  <svg
                    viewBox="0 0 100 100"
                    className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                    aria-hidden="true"
                  >
                    {LOGO_ANATOMY_PARTS.map((part) => {
                      const isActive = part.id === selectedPartId;
                      return (
                        <g key={part.id}>
                          <line
                            x1={part.target.x}
                            y1={part.target.y}
                            x2={part.callout.x}
                            y2={part.callout.y}
                            stroke={isActive ? '#F4F4F2' : '#6E6E6E'}
                            strokeWidth={isActive ? '0.45' : '0.28'}
                            strokeDasharray={isActive ? 'none' : '1.2 1.2'}
                          />
                          {isActive && (
                            <circle
                              cx={part.target.x}
                              cy={part.target.y}
                              r="4.2"
                              fill="none"
                              stroke="#F4F4F2"
                              strokeWidth="0.32"
                              opacity="0.6"
                            />
                          )}
                          <circle
                            cx={part.target.x}
                            cy={part.target.y}
                            r="2.1"
                            fill={isActive ? '#F4F4F2' : '#141414'}
                            stroke="#F4F4F2"
                            strokeWidth="0.45"
                          />
                          <circle
                            cx={part.target.x}
                            cy={part.target.y}
                            r="0.7"
                            fill={isActive ? '#141414' : '#F4F4F2'}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Interactive Callout Hotspots */}
                  {LOGO_ANATOMY_PARTS.map((part) => {
                    const isActive = part.id === selectedPartId;
                    return (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() => setSelectedPartId(part.id)}
                        onMouseEnter={() => setSelectedPartId(part.id)}
                        style={{
                          left: `${part.callout.x}%`,
                          top: `${part.callout.y}%`,
                        }}
                        className={`absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-all ${
                          isActive
                            ? 'border-cleanroom bg-cleanroom text-pureblack shadow-sm'
                            : 'border-carbonBorder bg-carbon/90 text-silverMetal hover:border-silverMetal hover:text-cleanroom'
                        }`}
                        aria-label={`Inspect ${part.title}`}
                      >
                        {part.glyph}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="p-4 sm:p-6">
                  <div className="overflow-hidden rounded-subcard border border-carbonBorder bg-carbon">
                    <img
                      src={activeSpecimen.image}
                      alt={activeSpecimen.label}
                      className="h-[380px] w-full object-contain bg-carbon sm:h-[460px]"
                    />
                  </div>
                </div>
              )}

              <div className="border-t border-carbonBorder px-5 py-3.5 text-xs text-silverMetal">
                {activeSpecimen.caption}
              </div>
            </div>
          </div>

          {/* Right Technical Breakdown Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3">
              {LOGO_ANATOMY_PARTS.map((part) => {
                const isActive = part.id === selectedPartId;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => {
                      setActiveTab('anatomy');
                      setSelectedPartId(part.id);
                    }}
                    className={`w-full rounded-bento border p-5 text-left transition-colors ${
                      isActive
                        ? 'border-cleanroom bg-carbonCard'
                        : 'border-carbonBorder bg-carbon/60 hover:border-slateMetal'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-subcard font-mono text-xs font-semibold ${
                          isActive
                            ? 'bg-cleanroom text-pureblack'
                            : 'border border-carbonBorder bg-carbon text-silverMetal'
                        }`}
                      >
                        {part.glyph}
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-cleanroom">
                          {part.title}
                        </p>
                        <p className="text-xs text-silverMetal">{part.subtitle}</p>
                      </div>
                    </div>

                    <p className="mt-3.5 text-xs leading-relaxed text-silverMetal">
                      {part.description}
                    </p>

                    <div className="mt-3.5 inline-flex items-center rounded-full border border-carbonBorder px-2.5 py-1 font-mono text-[10px] text-cleanroom">
                      {part.spec}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-bento border border-carbonBorder bg-[#0F1012] p-5">
              <p className="font-display text-xs font-semibold text-cleanroom">
                {selectedPart.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-silverMetal">
                Every physical wafer etching, PCB silkscreen, and OLED mark preserves the exact{' '}
                <span className="font-mono text-cleanroom">0.25X</span> negative-space clearance separating the open circular node from the chevron spine.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
