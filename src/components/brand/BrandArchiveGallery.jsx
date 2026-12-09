import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { gsap } from '../../hooks/useSmoothScroll';
import { CURATED_SHOWCASE_ITEMS } from '../../data/brandData';

export default function BrandArchiveGallery() {
  const sectionRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      // 1. Dual-Direction Horizontal Scroll Drift Strip (danilodemarco.com motion)
      gsap.fromTo(
        '.drift-track-left',
        { xPercent: 2 },
        {
          xPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.drift-strip-wrapper',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        '.drift-track-right',
        { xPercent: -10 },
        {
          xPercent: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: '.drift-strip-wrapper',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      // 2. Scroll-linked zoom-in/zoom-out on every showcase photograph
      const zoomImages = gsap.utils.toArray('.showcase-zoom-img');
      zoomImages.forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.1 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.showcase-card') || img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      });

      // 3. Subtle vertical counter-parallax between editorial cards
      const cards = gsap.utils.toArray('.showcase-card');
      cards.forEach((card) => {
        const offset = Number(card.getAttribute('data-parallax') || 0);
        if (!offset) return;
        gsap.fromTo(
          card,
          { y: offset },
          {
            y: -offset,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % CURATED_SHOWCASE_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + CURATED_SHOWCASE_ITEMS.length) %
              CURATED_SHOWCASE_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const activeLightboxItem =
    lightboxIndex !== null ? CURATED_SHOWCASE_ITEMS[lightboxIndex] : null;

  const stripTop = CURATED_SHOWCASE_ITEMS.slice(0, 6);
  const stripBottom = CURATED_SHOWCASE_ITEMS.slice(5, 11);

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="overflow-hidden bg-cleanroom py-20 lg:py-28"
    >
      {/* Editorial Intro */}
      <div className="mx-auto max-w-studio px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="section-h2 font-semibold text-pureblack">
              Curated Brand Showcase.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slateMetal sm:text-base">
              Eleven selected physical, digital, and cleanroom artifacts demonstrating how Allvash translates silicon geometry into tangible media.
            </p>
          </div>
          <p className="font-mono text-xs text-slateMetal">
            Click any plate to inspect full-scale
          </p>
        </div>
      </div>

      {/* Dual-Direction Horizontal Scroll Drift Filmstrip (danilodemarco.com) */}
      <div className="drift-strip-wrapper my-12 space-y-4 border-y border-siliconGray bg-surfaceSubtle/45 py-8">
        <div className="drift-track-left flex w-max gap-4 px-5 will-change-transform">
          {stripTop.map((item) => {
            const masterIdx = CURATED_SHOWCASE_ITEMS.findIndex(
              (m) => m.id === item.id
            );
            return (
              <button
                key={`top-${item.id}`}
                type="button"
                onClick={() => setLightboxIndex(masterIdx)}
                className="group relative h-40 w-64 shrink-0 overflow-hidden rounded-subcard border border-siliconGray bg-carbon sm:h-48 sm:w-80"
                aria-label={`Open ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-carbon/80 px-2.5 py-1 text-[10px] font-medium text-cleanroom backdrop-blur-sm">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="drift-track-right flex w-max gap-4 px-5 will-change-transform">
          {stripBottom.map((item) => {
            const masterIdx = CURATED_SHOWCASE_ITEMS.findIndex(
              (m) => m.id === item.id
            );
            return (
              <button
                key={`bot-${item.id}`}
                type="button"
                onClick={() => setLightboxIndex(masterIdx)}
                className="group relative h-40 w-64 shrink-0 overflow-hidden rounded-subcard border border-siliconGray bg-carbon sm:h-48 sm:w-80"
                aria-label={`Open ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-carbon/80 px-2.5 py-1 text-[10px] font-medium text-cleanroom backdrop-blur-sm">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Locked 12-Column Asymmetric Magazine Bento Grid (11 Curated Items, 0 Blank Space) */}
      <div className="mx-auto max-w-studio px-5 pt-4 sm:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {CURATED_SHOWCASE_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              data-parallax={item.parallaxOffset}
              onClick={() => setLightboxIndex(idx)}
              className={`showcase-card group flex flex-col overflow-hidden rounded-bento border border-siliconGray bg-cleanroom text-left transition-colors duration-200 hover:border-pureblack will-change-transform ${item.colSpan}`}
            >
              <div
                className={`relative w-full flex-1 overflow-hidden bg-carbon ${item.aspect}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="showcase-zoom-img h-full w-full object-cover will-change-transform"
                />
                <div className="pointer-events-none absolute left-3 top-3 rounded-full bg-carbon/80 px-2.5 py-1 text-[10px] font-medium text-cleanroom backdrop-blur-sm">
                  {item.category}
                </div>
                <div className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-cleanroom/90 text-pureblack opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </div>
              </div>

              <div className="bg-cleanroom p-4 sm:p-5">
                <h3 className="font-display text-sm font-semibold text-pureblack sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slateMetal">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Cleanroom Lightbox */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-bento border border-carbonBorder bg-[#0F1012] text-cleanroom"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-carbonBorder px-5 py-3.5">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-silverMetal">
                <span className="text-cleanroom tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(CURATED_SHOWCASE_ITEMS.length).padStart(2, '0')}
                </span>
                <span>·</span>
                <span>{activeLightboxItem.category}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-carbonBorder text-silverMetal transition-colors hover:border-cleanroom hover:text-cleanroom"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-black/50 p-4 sm:p-6">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="max-h-[64vh] w-auto max-w-full rounded-subcard object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + CURATED_SHOWCASE_ITEMS.length) %
                      CURATED_SHOWCASE_ITEMS.length
                  )
                }
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-carbonBorder bg-carbon/85 text-cleanroom transition-colors hover:border-cleanroom"
                aria-label="Previous plate"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex + 1) % CURATED_SHOWCASE_ITEMS.length
                  )
                }
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-carbonBorder bg-carbon/85 text-cleanroom transition-colors hover:border-cleanroom"
                aria-label="Next plate"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-carbonBorder px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-base font-semibold text-cleanroom">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-0.5 text-xs text-silverMetal">
                  {activeLightboxItem.caption}
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-slateMetal">
                ESC to close · ← / → to navigate
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
