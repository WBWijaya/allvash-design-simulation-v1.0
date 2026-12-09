import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { gsap } from '../../hooks/useSmoothScroll';
import { BRAND_IDENTITY } from '../../data/brandData';

export default function HeroSection({ onOpenSimulator }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      // Crisp masked display headline entrance (immediate, never stuck at opacity 0)
      gsap.from('.hero-reveal-line', {
        yPercent: 105,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
      });

      // Scroll-linked zoom-in & vertical depth on primary Hero photograph (starts uncropped at 1.0)
      gsap.fromTo(
        '.hero-photo-zoom',
        { scale: 1.0, yPercent: 0 },
        {
          scale: 1.08,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      // Counter-parallax horizontal/vertical drift on secondary inset plate
      gsap.fromTo(
        '.hero-inset-plate',
        { y: 24, x: 0 },
        {
          y: -36,
          x: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToShowcase = () => {
    const el = document.getElementById('showcase');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-siliconGray bg-cleanroom pattern-grid-light"
    >
      <div className="mx-auto grid max-w-studio grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-24">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-6">
          <h1 className="hero-display font-semibold text-pureblack">
            <span className="reveal-mask">
              <span className="hero-reveal-line block pb-[0.16em] leading-[1.08]">
                Engineered
              </span>
            </span>
            <span className="reveal-mask">
              <span className="hero-reveal-line block pb-[0.16em] leading-[1.08]">
                Around
              </span>
            </span>
            <span className="reveal-mask">
              <span className="hero-reveal-line block pb-[0.16em] leading-[1.08] text-slateMetal">
                Silicon.
              </span>
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-relaxed text-slateMetal sm:text-lg">
            Design &amp; Silicon Simulation Architecture — uniting cleanroom brand craft with real-time 3D semiconductor engineering.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenSimulator}
              className="inline-flex items-center gap-2.5 rounded-full bg-carbon px-6 py-3.5 text-sm font-medium text-cleanroom transition-transform duration-200 hover:-translate-y-0.5 hover:bg-pureblack"
            >
              Explore 3D Chip Lab
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={scrollToShowcase}
              className="inline-flex items-center gap-2 rounded-full border border-siliconGray bg-cleanroom px-5 py-3.5 text-sm font-medium text-pureblack transition-colors hover:border-pureblack"
            >
              View Showcase
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Editorial Photographic Composition with Scroll Zoom & Counter-Parallax */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[4/5] max-h-[580px] w-full max-w-[464px] overflow-hidden rounded-bento border border-siliconGray bg-carbon">
            <img
              src={BRAND_IDENTITY.heroPrimaryImage}
              alt="Allvash cleanroom silicon surface macro photography"
              className="hero-photo-zoom h-full w-full object-contain will-change-transform"
            />
          </div>

          {/* Secondary Floating Editorial Plate */}
          <div className="hero-inset-plate relative z-10 -mt-12 ml-auto mr-2 hidden w-48 overflow-hidden rounded-subcard border border-siliconGray bg-cleanroom p-1.5 shadow-sm sm:block sm:w-56">
            <div className="aspect-[16/10] overflow-hidden rounded-[4px] bg-carbon">
              <img
                src={BRAND_IDENTITY.heroSecondaryImage}
                alt="Allvash anti-static silver foil packaging"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
