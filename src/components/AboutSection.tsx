import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mainFrameRef = useRef<HTMLDivElement>(null);
  const mainImgRef = useRef<HTMLImageElement>(null);
  const insetWrapRef = useRef<HTMLDivElement>(null);
  const lineARef = useRef<HTMLParagraphElement>(null);
  const lineBRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Opposing horizontal scrubbed editorial statement band (smooth transition from Hero -> About)
      gsap.fromTo(
        lineARef.current,
        { xPercent: -4 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-manifesto-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        lineBRef.current,
        { xPercent: 4 },
        {
          xPercent: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-manifesto-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );

      // Masked split-line headline reveal
      gsap.from('.about-mask-line', {
        yPercent: 110,
        opacity: 0,
        duration: 1.15,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.about-copy-col',
          start: 'top 78%',
        },
      });

      gsap.from('.about-fade', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-copy-col',
          start: 'top 72%',
        },
      });

      // Silk curtain clip-path unveil + parallax inner zoom on primary photography
      gsap.fromTo(
        mainFrameRef.current,
        { clipPath: 'inset(14% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.25,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: mainFrameRef.current,
            start: 'top 82%',
          },
        }
      );

      gsap.fromTo(
        mainImgRef.current,
        { scale: 1.18, yPercent: -6 },
        {
          scale: 1.02,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: mainFrameRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        insetWrapRef.current,
        { y: 40 },
        {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-visual-col',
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
      id="about"
      ref={sectionRef}
      className="relative bg-[#FAF6F0] text-[#261815] overflow-hidden"
    >
      {/* Smooth Editorial Transition Band — Opposing Kinetic Typography */}
      <div className="about-manifesto-band py-16 sm:py-24 border-b border-[#261815]/10 overflow-hidden select-none">
        <div className="space-y-1 text-center px-4">
          <p
            ref={lineARef}
            className="font-serif-luxury font-light italic tracking-[-0.02em] text-[clamp(2rem,5.2vw,4.6rem)] leading-[1.08] text-[#261815]/88 whitespace-nowrap gpu-layer"
          >
            Heirloom Silk · Antique Kasab Zari · Sculptural Fit
          </p>
          <p
            ref={lineBRef}
            className="font-serif-luxury font-light tracking-[0.04em] text-[clamp(1.65rem,4.4vw,3.9rem)] leading-[1.1] text-[#4A121C]/75 whitespace-nowrap gpu-layer"
          >
            Hand-Tensioned on Teakwood · Crafted Without Shortcuts
          </p>
        </div>
      </div>

      {/* Main About Editorial Spread */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 py-24 sm:py-36 lg:py-44">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left Storytelling Column */}
          <div className="about-copy-col lg:col-span-6 space-y-9">
            <div className="about-fade flex items-center gap-4">
              <span className="h-[1px] w-10 bg-[#4A121C]" />
              <span className="text-[11px] uppercase tracking-[0.32em] text-[#4A121C] font-medium">
                01 · The Atelier
              </span>
            </div>

            <h2 className="font-serif-luxury font-light tracking-[-0.025em] leading-[1.02] text-4xl sm:text-5xl lg:text-[4.15rem] text-[#261815]">
              <span className="block overflow-hidden pb-1">
                <span className="about-mask-line block">
                  Where Centuries of
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="about-mask-line block">
                  <em className="italic text-[#4A121C]">Maggam Artistry</em> Meet
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="about-mask-line block">
                  Modern Silhouettes.
                </span>
              </span>
            </h2>

            <div className="about-fade space-y-5 text-sm sm:text-[15.5px] text-[#5A4A44] leading-[1.9] font-light max-w-xl">
              <p>
                Born out of deep reverence for South Indian bridal embroidery
                and handloom silk heritage, Emporium is a private couture
                atelier devoted to custom bridal blouses, sculptural Maggam and
                Aari work, and bespoke designer sarees.
              </p>
              <p>
                Every creation begins on a seasoned teakwood adda frame, where
                third-generation master karigars translate your story into
                antique kasab gold, freshwater seed pearls, and custom-dyed
                mulberry silk—finished with invisible seams and effortless
                all-day comfort.
              </p>
            </div>

            {/* Quiet Archival Provenance Row */}
            <div className="about-fade grid grid-cols-3 gap-6 pt-9 border-t border-[#261815]/14">
              <div>
                <p className="font-serif-luxury font-light text-4xl sm:text-5xl text-[#4A121C]">
                  24<span className="text-2xl text-[#8C6E45]">+</span>
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#6C5952] mt-2">
                  Years of Heritage
                </p>
              </div>
              <div>
                <p className="font-serif-luxury font-light text-4xl sm:text-5xl text-[#261815]">
                  100<span className="text-2xl text-[#8C6E45]">%</span>
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#6C5952] mt-2">
                  Hand-Embroidered
                </p>
              </div>
              <div>
                <p className="font-serif-luxury font-light text-4xl sm:text-5xl text-[#8C6E45]">
                  1,800<span className="text-2xl">+</span>
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#6C5952] mt-2">
                  Brides Dressed
                </p>
              </div>
            </div>
          </div>

          {/* Right Layered Editorial Parallax Photography */}
          <div className="about-visual-col lg:col-span-6 relative pb-12 sm:pb-24">
            <div
              ref={mainFrameRef}
              className="relative aspect-[4/4.8] w-full sm:w-[86%] ml-auto overflow-hidden bg-[#E6DAC8]"
            >
              <img
                ref={mainImgRef}
                src="./images/artisan-maggam-frame.jpg"
                alt="Master artisan hand-embroidering gold zardosi Maggam work on silk stretched across a wooden adda frame"
                loading="lazy"
                className="h-full w-full object-cover gpu-layer"
              />
            </div>

            {/* Offset Floating Material Study Plate */}
            <div
              ref={insetWrapRef}
              className="hidden sm:block absolute bottom-0 left-0 w-[47%] aspect-[4/3] overflow-hidden border-[10px] border-[#FAF6F0] bg-[#E6DAC8] shadow-[0_28px_70px_-24px_rgba(38,24,21,0.28)] gpu-layer"
            >
              <img
                src="./images/craft-anatomy-flatlay.jpg"
                alt="Pure silk thread spools, antique gold zari bobbins, pearls, and brass aari needles"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="hidden sm:block absolute -bottom-1 right-0 text-[10px] uppercase tracking-[0.28em] text-[#8C6E45]">
              Fig. 01 — Teakwood Adda Atelier, Jubilee Hills
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
