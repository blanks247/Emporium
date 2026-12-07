import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS_LIST } from '../data/atelierData';

export const TestimonialsSection: React.FC = () => {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS_LIST.length) % TESTIMONIALS_LIST.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS_LIST.length);

  const current = TESTIMONIALS_LIST[index];

  return (
    <section
      id="testimonials"
      className="relative py-28 sm:py-40 bg-[#FAF6F0] text-[#261815] border-t border-[#261815]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-14 relative">
        {/* Top Provenance Header */}
        <div className="flex items-center justify-between gap-4 mb-14 sm:mb-20">
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-10 bg-[#4A121C]" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-[#4A121C] font-medium">
              07 · Client Chronicles
            </span>
          </div>
          <span className="font-serif-luxury italic text-lg text-[#8C6E45]">
            0{index + 1} / 0{TESTIMONIALS_LIST.length}
          </span>
        </div>

        {/* Asymmetric Editorial Pull-Quote Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Giant Sculptural Serif Quotation Glyph */}
          <div className="lg:col-span-2 hidden lg:block select-none">
            <span
              aria-hidden="true"
              className="font-serif-luxury italic text-[9rem] leading-[0.65] text-[#C8A870]/35 block"
            >
              “
            </span>
          </div>

          <div className="lg:col-span-10 min-h-[270px] sm:min-h-[250px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="space-y-10"
              >
                <blockquote className="font-serif-luxury italic font-light text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.3] text-[#261815]">
                  “{current.quote}”
                </blockquote>

                <div className="pt-7 border-t border-[#261815]/14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="font-serif-luxury text-2xl sm:text-3xl text-[#4A121C]">
                      {current.client}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#6C5952] mt-1">
                      {current.occasion} · {current.city}
                    </p>
                  </div>
                  <p className="text-xs text-[#8C6E45] tracking-wide font-light">
                    Commission — {current.creation}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Minimal Architectural Pagination Controls */}
            <div className="mt-12 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {TESTIMONIALS_LIST.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setIndex(idx)}
                    aria-label={`Read chronicle from ${item.client}`}
                    className="py-2 cursor-pointer focus:outline-none"
                  >
                    <span
                      className="block h-[1.5px] transition-all duration-500"
                      style={{
                        width: idx === index ? '48px' : '18px',
                        backgroundColor:
                          idx === index ? '#4A121C' : 'rgba(38,24,21,0.2)',
                      }}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.26em] text-[#261815]">
                <button
                  onClick={prev}
                  aria-label="Previous client chronicle"
                  className="editorial-link py-2 hover:text-[#4A121C] transition-colors cursor-pointer"
                >
                  ← Prev
                </button>
                <span className="text-[#C8A870]/60">/</span>
                <button
                  onClick={next}
                  aria-label="Next client chronicle"
                  className="editorial-link py-2 hover:text-[#4A121C] transition-colors cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
