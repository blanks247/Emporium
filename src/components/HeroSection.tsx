import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onExploreCollections: () => void;
  onBookDesign: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCollections,
  onBookDesign,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ delay: 0.45 });

      intro
        .fromTo(
          ruleRef.current,
          { scaleX: 0, transformOrigin: 'left' },
          { scaleX: 1, duration: 0.9, ease: 'power3.out' }
        )
        .from(
          '.hero-line-inner',
          {
            yPercent: 115,
            rotateZ: 1.2,
            opacity: 0,
            duration: 1.25,
            stagger: 0.14,
            ease: 'power4.out',
          },
          '-=0.55'
        )
        .from(
          '.hero-fade-in',
          {
            y: 22,
            opacity: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.75'
        );

      // Cinematic scrubbed parallax zoom & atmospheric depth on scroll
      gsap.to(bgRef.current, {
        yPercent: 16,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        yPercent: -14,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#1B110F] text-[#FAF6F0] flex flex-col justify-between"
    >
      {/* Full-Screen Editorial Campaign Photography */}
      <div ref={bgRef} className="pointer-events-none absolute inset-0 gpu-layer">
        <img
          src="./images/hero-bridal-campaign.jpg"
          alt="Bespoke deep maroon bridal blouse and silk saree with antique champagne-gold Maggam zardosi embroidery"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[72%_top] sm:object-[64%_center] lg:object-center animate-hero-zoom"
        />
        {/* Sculpted directional light falloff for high-contrast editorial typography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(22,13,11,0.92) 0%, rgba(44,14,20,0.72) 44%, rgba(22,13,11,0.18) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(22,13,11,0.48) 0%, transparent 28%, rgba(22,13,11,0.82) 100%)',
          }}
        />
      </div>

      {/* Subtle architectural frame hairline on desktop */}
      <div className="pointer-events-none hidden lg:block absolute inset-x-12 top-24 bottom-10 border-t border-b border-[#FAF6F0]/10 z-10" />

      {/* Top Spacer */}
      <div className="h-24 sm:h-28" />

      {/* Main Editorial Typography & CTAs */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 py-8 sm:py-12 gpu-layer"
      >
        <div className="max-w-3xl">
          <div className="hero-fade-in flex items-center gap-4 mb-7 sm:mb-9">
            <span ref={ruleRef} className="h-[1px] w-12 bg-[#DFC390] block" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#DFC390] font-medium">
              Haute Maggam &amp; Aari Couture · Hyderabad
            </span>
          </div>

          <h1 className="font-serif-luxury font-light tracking-[-0.025em] leading-[0.94] text-[clamp(3.15rem,8vw,7.4rem)] text-[#FAF6F0]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">
                Crafted with <em className="italic font-light text-[#DFC390]">Tradition.</em>
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line-inner block">
                Designed for You.
              </span>
            </span>
          </h1>

          <p className="hero-fade-in mt-7 sm:mt-9 max-w-lg text-sm sm:text-[16px] text-[#E6DAC8]/88 font-light leading-[1.85]">
            Bespoke bridal blouses, hand-worked Maggam and Aari embroidery, and
            heirloom designer sarees—sculpted stitch by stitch for timeless
            Indian celebrations.
          </p>

          <div className="hero-fade-in mt-10 sm:mt-12 flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              onClick={onExploreCollections}
              style={{ ['--btn-hover-bg' as string]: '#DFC390' }}
              className="couture-btn inline-flex items-center gap-4 bg-[#FAF6F0] text-[#1B110F] px-8 py-4 text-[11px] uppercase tracking-[0.26em] font-semibold transition-colors duration-300 cursor-pointer"
            >
              <span>Explore Collections</span>
              <span className="text-sm leading-none">→</span>
            </button>

            <button
              onClick={onBookDesign}
              style={{ ['--btn-hover-bg' as string]: '#4A121C' }}
              className="couture-btn inline-flex items-center gap-3 border border-[#DFC390]/70 text-[#FAF6F0] px-8 py-4 text-[11px] uppercase tracking-[0.26em] font-medium hover:border-[#4A121C] transition-colors duration-300 cursor-pointer"
            >
              <span>Book Your Design</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Quiet Editorial Bar */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 pb-8 pt-4 flex items-end justify-between">
        <div className="hero-fade-in hidden md:flex items-center gap-6 text-[10px] uppercase tracking-[0.28em] text-[#E6DAC8]/70">
          <span>I. Bridal Blouses</span>
          <span className="text-[#C8A870]/60">/</span>
          <span>II. Maggam &amp; Aari</span>
          <span className="text-[#C8A870]/60">/</span>
          <span>III. Designer Sarees</span>
        </div>

        <button
          onClick={onExploreCollections}
          className="hero-fade-in flex items-center gap-3.5 text-[10px] uppercase tracking-[0.3em] text-[#DFC390] hover:text-white transition-colors ml-auto cursor-pointer"
        >
          <span>Scroll</span>
          <span className="relative block h-10 w-[1px] bg-[#DFC390]/25 overflow-hidden">
            <span className="animate-scroll-thread absolute inset-0 bg-[#DFC390]" />
          </span>
        </button>
      </div>
    </section>
  );
};
