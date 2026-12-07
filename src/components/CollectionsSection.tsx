import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { COLLECTIONS_LIST, CollectionItem } from '../data/atelierData';
import { X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CollectionsSectionProps {
  onEnquireCollection: (designTitle: string) => void;
  onModalToggle?: (isOpen: boolean) => void;
}

interface SpreadLayout {
  colSpan: string;
  aspect: string;
  verticalOffset: string;
}

// Asymmetric Vogue-style editorial rhythm across all 6 collections (never uniform SaaS cards)
const SPREAD_LAYOUTS: SpreadLayout[] = [
  { colSpan: 'lg:col-span-7', aspect: 'aspect-[16/11]', verticalOffset: '' },
  { colSpan: 'lg:col-span-5', aspect: 'aspect-[4/4.8]', verticalOffset: 'lg:mt-20' },
  { colSpan: 'lg:col-span-5', aspect: 'aspect-[4/4.4]', verticalOffset: 'lg:mt-16' },
  { colSpan: 'lg:col-span-7', aspect: 'aspect-[16/10.5]', verticalOffset: '' },
  { colSpan: 'lg:col-span-7', aspect: 'aspect-[16/10.8]', verticalOffset: '' },
  { colSpan: 'lg:col-span-5', aspect: 'aspect-[4/4.6]', verticalOffset: 'lg:mt-20' },
];

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  onEnquireCollection,
  onModalToggle,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeItem, setActiveItem] = useState<CollectionItem | null>(null);

  useEffect(() => {
    onModalToggle?.(Boolean(activeItem));
  }, [activeItem, onModalToggle]);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.col-mask-line', {
        yPercent: 112,
        opacity: 0,
        duration: 1.15,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
        },
      });

      // Silk-curtain clip-path unveils + scrubbed inner image counter-zoom for every editorial plate
      gsap.utils.toArray<HTMLElement>('.collection-spread').forEach((card) => {
        const frame = card.querySelector<HTMLElement>('.spread-frame');
        const img = card.querySelector<HTMLElement>('.spread-img');
        const meta = card.querySelector<HTMLElement>('.spread-meta');

        if (frame) {
          gsap.fromTo(
            frame,
            { clipPath: 'inset(12% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.2,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.16, yPercent: -4 },
            {
              scale: 1.02,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (meta) {
          gsap.from(meta, {
            y: 22,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="relative py-28 sm:py-40 bg-[#F3ECE1] text-[#261815]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Editorial Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 sm:pb-24 border-b border-[#261815]/14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-[1px] w-10 bg-[#4A121C]" />
              <span className="text-[11px] uppercase tracking-[0.32em] text-[#4A121C] font-medium">
                02 · Our Collections
              </span>
            </div>
            <h2 className="font-serif-luxury font-light tracking-[-0.025em] leading-[1.01] text-4xl sm:text-5xl lg:text-[4.35rem]">
              <span className="block overflow-hidden pb-1">
                <span className="col-mask-line block">
                  Six Disciplines of
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="col-mask-line block">
                  <em className="italic text-[#4A121C]">Indian Couture.</em>
                </span>
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm sm:text-[15px] text-[#5A4A44] font-light leading-[1.85]">
            Each discipline is hand-worked to order—from heirloom bridal Maggam
            blouses and delicate Aari needlework to contemporary scalloped
            sarees.
          </p>
        </div>

        {/* Asymmetric 12-Column Magazine Editorial Spreads */}
        <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-x-10 lg:gap-x-14 gap-y-20 lg:gap-y-28 items-start">
          {COLLECTIONS_LIST.map((item, idx) => {
            const layout = SPREAD_LAYOUTS[idx % SPREAD_LAYOUTS.length];
            return (
              <article
                key={item.id}
                data-cursor="DISCOVER"
                onClick={() => setActiveItem(item)}
                className={`collection-spread group cursor-pointer ${layout.colSpan} ${layout.verticalOffset}`}
              >
                {/* Curtain-Unveiled Editorial Photograph */}
                <div
                  className={`spread-frame relative w-full overflow-hidden bg-[#E6DAC8] ${layout.aspect}`}
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.subtitle}`}
                    loading="lazy"
                    className={`spread-img h-full w-full object-cover ${
                      item.imagePosition || 'object-center'
                    } transition-transform duration-1000 ease-out group-hover:scale-[1.04] gpu-layer`}
                  />
                  <div className="absolute inset-0 bg-[#1B110F]/0 group-hover:bg-[#1B110F]/14 transition-colors duration-700" />
                </div>

                {/* Quiet Archival Plate Typography */}
                <div className="spread-meta pt-6 pb-5 border-b border-[#261815]/14 flex items-baseline justify-between gap-6">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[#8C6E45]">
                      {item.index} · {item.categoryTag}
                    </p>
                    <h3 className="font-serif-luxury font-normal text-3xl sm:text-[2.3rem] leading-tight text-[#261815] group-hover:text-[#4A121C] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6C5952] font-light">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="editorial-link text-[10px] uppercase tracking-[0.26em] text-[#261815] font-medium">
                      Explore →
                    </span>
                    <p className="text-[11px] text-[#8C6E45] mt-1 font-light">
                      {item.leadTime}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bespoke Couture Monograph Detail Sheet */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 bg-[#1B110F]/76 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF6F0] border border-[#C8A870]/40 grid grid-cols-1 md:grid-cols-12 shadow-2xl"
            >
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-20 h-11 w-11 bg-[#FAF6F0]/92 text-[#261815] hover:bg-[#4A121C] hover:text-[#FAF6F0] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close collection sheet"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="md:col-span-6 min-h-[280px] bg-[#E6DAC8]">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className={`h-full w-full object-cover ${
                    activeItem.imagePosition || 'object-center'
                  }`}
                />
              </div>

              <div className="md:col-span-6 p-7 sm:p-11 flex flex-col justify-between space-y-7">
                <div className="space-y-5">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#8C6E45]">
                    Plate {activeItem.index} · {activeItem.categoryTag}
                  </p>
                  <h3 className="font-serif-luxury font-light text-4xl text-[#261815] leading-[1.05]">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-[#5A4A44] leading-[1.85] font-light">
                    {activeItem.description}
                  </p>

                  <div className="grid grid-cols-2 gap-6 py-4 border-y border-[#261815]/12 text-xs">
                    <div>
                      <p className="uppercase tracking-[0.22em] text-[#8C6E45] text-[10px]">
                        Atelier Craft
                      </p>
                      <p className="text-[#261815] font-medium mt-1">
                        {activeItem.craftNote}
                      </p>
                    </div>
                    <div>
                      <p className="uppercase tracking-[0.22em] text-[#8C6E45] text-[10px]">
                        Commission Time
                      </p>
                      <p className="text-[#261815] font-medium mt-1">
                        {activeItem.leadTime}
                      </p>
                    </div>
                  </div>

                  {/* Clean Roman-Numeral Couture Notes (No generic SaaS checkmarks) */}
                  <ol className="space-y-3 pt-1">
                    {activeItem.details.map((detail, dIdx) => (
                      <li
                        key={detail}
                        className="flex items-baseline gap-3.5 text-xs sm:text-sm text-[#3F2E29] font-light leading-relaxed"
                      >
                        <span className="font-serif-luxury italic text-[#8C6E45] text-base shrink-0">
                          {['I.', 'II.', 'III.'][dIdx]}
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <button
                  onClick={() => {
                    const title = activeItem.title;
                    setActiveItem(null);
                    onEnquireCollection(title);
                  }}
                  style={{ ['--btn-hover-bg' as string]: '#261815' }}
                  className="couture-btn w-full py-4 bg-[#4A121C] text-[#FAF6F0] text-[11px] uppercase tracking-[0.26em] font-medium transition-colors cursor-pointer"
                >
                  Commission From This Discipline
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
