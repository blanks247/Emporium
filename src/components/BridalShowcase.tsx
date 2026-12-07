import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BridalShowcaseProps {
  onBookBridal: () => void;
}

export const BridalShowcase: React.FC<BridalShowcaseProps> = ({
  onBookBridal,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitFrameRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const detailImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bridal-mask-line', {
        yPercent: 112,
        opacity: 0,
        duration: 1.15,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
        },
      });

      gsap.from('.bridal-fade', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 68%',
        },
      });

      // Silk-curtain clip-path unveil on main bridal portrait
      gsap.fromTo(
        portraitFrameRef.current,
        { clipPath: 'inset(14% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.3,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: portraitFrameRef.current,
            start: 'top 82%',
          },
        }
      );

      gsap.fromTo(
        portraitImgRef.current,
        { scale: 1.16, yPercent: -4 },
        {
          scale: 1.02,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        detailImgRef.current,
        { yPercent: -8, scale: 1.12 },
        {
          yPercent: 8,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="bridal"
      ref={sectionRef}
      className="relative py-28 sm:py-44 bg-[#4A121C] text-[#FAF6F0] overflow-hidden border-t border-[#DFC390]/18"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          {/* Left: Grand Vertical Bridal Portrait Plate */}
          <div className="lg:col-span-6">
            <div
              ref={portraitFrameRef}
              className="relative aspect-[3/4] w-full overflow-hidden bg-[#350C13]"
            >
              <img
                ref={portraitImgRef}
                src="./images/bridal-couture-portrait.jpg"
                alt="Deep maroon bridal silk Maggam blouse with antique gold peacock zardosi embroidery and ivory tissue saree drape"
                loading="lazy"
                className="h-full w-full object-cover object-[center_26%] gpu-layer"
              />
              <div className="pointer-events-none absolute inset-4 sm:inset-6 border border-[#DFC390]/25" />
            </div>
            <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-[#DFC390]/75">
              Plate 06 — Muhurtham Maroon Zardosi &amp; Ivory Tissue Kanchipuram
            </p>
          </div>

          {/* Right: Bridal Editorial Narrative & Inset Plate */}
          <div className="lg:col-span-6 space-y-10">
            <div className="bridal-fade flex items-center gap-4">
              <span className="h-[1px] w-10 bg-[#DFC390]" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#DFC390]">
                05 · The Bridal Collection
              </span>
            </div>

            <h2 className="font-serif-luxury font-light tracking-[-0.025em] leading-[1.01] text-4xl sm:text-5xl lg:text-[4.25rem] text-[#FAF6F0]">
              <span className="block overflow-hidden pb-1">
                <span className="bridal-mask-line block">
                  Heirloom Trousseau
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="bridal-mask-line block">
                  for Your{' '}
                  <em className="italic text-[#DFC390]">Muhurtham.</em>
                </span>
              </span>
            </h2>

            <p className="bridal-fade text-sm sm:text-[15.5px] text-[#E6DAC8]/88 font-light leading-[1.9] max-w-xl">
              From sacred Pelli Kuthuru mornings to candlelit wedding
              receptions, our private bridal salon crafts deeply personal
              blouses and saree drapes that honour family heirlooms while
              framing you in effortless regal poise.
            </p>

            {/* Ceremonial Trousseau Chapters */}
            <div className="bridal-fade grid grid-cols-1 sm:grid-cols-3 gap-7 py-8 border-y border-[#DFC390]/22">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFC390]/65 mb-1">
                  I.
                </p>
                <p className="font-serif-luxury text-2xl text-[#DFC390]">
                  Muhurtham
                </p>
                <p className="text-xs text-[#E6DAC8]/75 mt-1.5 font-light leading-relaxed">
                  Heavy temple zardosi, 3D nakshi peacocks &amp; antique kasab.
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFC390]/65 mb-1">
                  II.
                </p>
                <p className="font-serif-luxury text-2xl text-[#DFC390]">
                  Pelli Kuthuru
                </p>
                <p className="text-xs text-[#E6DAC8]/75 mt-1.5 font-light leading-relaxed">
                  Vibrant silk resham florals, delicate pearl drops &amp; aari.
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFC390]/65 mb-1">
                  III.
                </p>
                <p className="font-serif-luxury text-2xl text-[#DFC390]">
                  Reception
                </p>
                <p className="text-xs text-[#E6DAC8]/75 mt-1.5 font-light leading-relaxed">
                  Sculpted contemporary cuts with champagne cut-dana shimmer.
                </p>
              </div>
            </div>

            {/* Inset Horizontal Detail Plate + Couture Appointment CTA */}
            <div className="bridal-fade flex flex-col sm:flex-row items-start sm:items-center gap-8 pt-2">
              <div className="w-full sm:w-44 aspect-[4/3] overflow-hidden bg-[#350C13] shrink-0">
                <img
                  ref={detailImgRef}
                  src="./images/hero-maggam-blouse.jpg"
                  alt="Handcrafted bridal Maggam blouse sleeve detail"
                  loading="lazy"
                  className="h-full w-full object-cover gpu-layer"
                />
              </div>

              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#E6DAC8]/75">
                  Private Bridal Salon · In-Studio &amp; Worldwide Video
                </p>
                <button
                  onClick={onBookBridal}
                  style={{ ['--btn-hover-bg' as string]: '#DFC390' }}
                  className="couture-btn inline-flex items-center gap-4 bg-[#FAF6F0] text-[#4A121C] px-8 py-4 text-[11px] uppercase tracking-[0.26em] font-semibold hover:text-[#1B110F] transition-colors cursor-pointer"
                >
                  <span>Reserve Bridal Appointment</span>
                  <span className="text-sm leading-none">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
