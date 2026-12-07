import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SIGNATURE_PIECES } from '../data/atelierData';

gsap.registerPlugin(ScrollTrigger);

interface SignatureGalleryProps {
  onSelectSignature: (title: string) => void;
}

export const SignatureGallery: React.FC<SignatureGalleryProps> = ({
  onSelectSignature,
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.sig-mask-line', {
        yPercent: 112,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getFrameWidth = (aspect: 'portrait' | 'landscape' | 'tall') => {
    if (aspect === 'landscape') return 'w-[80vw] sm:w-[440px] lg:w-[520px]';
    if (aspect === 'tall') return 'w-[72vw] sm:w-[340px] lg:w-[380px]';
    return 'w-[76vw] sm:w-[380px] lg:w-[420px]';
  };

  const getAspectClass = (aspect: 'portrait' | 'landscape' | 'tall') => {
    if (aspect === 'landscape') return 'aspect-[16/10.5]';
    if (aspect === 'tall') return 'aspect-[3/4.05]';
    return 'aspect-[4/4.65]';
  };

  // Duplicate pieces once for a seamless infinite automatic loop
  const loopedPieces = [...SIGNATURE_PIECES, ...SIGNATURE_PIECES];

  return (
    <section
      id="signatures"
      ref={sectionRef}
      className="relative py-28 sm:py-36 lg:py-40 bg-[#FAF6F0] text-[#261815] overflow-hidden"
    >
      {/* Editorial Heading */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 mb-12 sm:mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-4 mb-5">
            <span className="h-[1px] w-10 bg-[#4A121C]" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-[#4A121C] font-medium">
              03 · Signature Archive
            </span>
          </div>
          <h2 className="font-serif-luxury font-light tracking-[-0.025em] leading-[1.02] text-4xl sm:text-5xl lg:text-[4.25rem]">
            <span className="block overflow-hidden pb-1">
              <span className="sig-mask-line block">
                An Editorial Gallery of{' '}
                <em className="italic text-[#4A121C]">Rare Pieces.</em>
              </span>
            </span>
          </h2>
        </div>

        <p className="text-[10px] uppercase tracking-[0.28em] text-[#8C6E45]">
          Hover to pause · Click any piece to enquire
        </p>
      </div>

      {/* Continuous Seamless Automatic Runway Carousel */}
      <div className="runway-track relative w-full overflow-hidden">
        {/* Soft edge fade masks for uninterrupted editorial framing */}
        <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-[#FAF6F0] to-transparent" />
        <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-[#FAF6F0] to-transparent" />

        <div className="animate-runway-glide flex items-start w-max gpu-layer">
          {loopedPieces.map((piece, idx) => (
            <article
              key={`${piece.id}-${idx}`}
              data-cursor="ENQUIRE"
              onClick={() => onSelectSignature(piece.title)}
              className={`group shrink-0 cursor-pointer mr-8 sm:mr-12 lg:mr-16 ${getFrameWidth(
                piece.aspect
              )} ${piece.offsetClass}`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#E6DAC8] ${getAspectClass(
                  piece.aspect
                )}`}
              >
                <img
                  src={piece.image}
                  alt={`${piece.title} — ${piece.fabric}`}
                  loading="lazy"
                  className={`h-full w-full object-cover ${
                    piece.imagePosition || 'object-center'
                  } group-hover:scale-[1.06] transition-transform duration-1000 ease-out`}
                />
                <div className="absolute inset-0 bg-[#1B110F]/0 group-hover:bg-[#1B110F]/14 transition-colors duration-500" />
              </div>

              {/* Archival Plate Caption */}
              <div className="pt-5 pb-3.5 border-b border-[#261815]/14 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#8C6E45]">
                    {piece.code} · {piece.category}
                  </p>
                  <h3 className="font-serif-luxury font-normal text-2xl sm:text-[1.8rem] text-[#261815] group-hover:text-[#4A121C] transition-colors mt-1">
                    {piece.title}
                  </h3>
                  <p className="text-xs text-[#6C5952] font-light mt-0.5">
                    {piece.fabric}
                  </p>
                </div>
                <span className="text-[11px] text-[#8C6E45] shrink-0 font-light">
                  {piece.craftHours}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
