import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { CRAFT_STAGES } from '../data/atelierData';

gsap.registerPlugin(ScrollTrigger);

const AUTO_INTERVAL_MS = 4500;

export const CraftsmanshipSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Subtle entrance reveal when scrolling into the section
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.craft-entrance', {
        y: 30,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Pure automatic stage cycling (pauses gently on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CRAFT_STAGES.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeStage = CRAFT_STAGES[activeIndex];

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative py-28 sm:py-36 lg:py-44 bg-[#1B110F] text-[#FAF6F0] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Clean Editorial Header */}
        <div className="craft-entrance flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 sm:pb-16 border-b border-[#FAF6F0]/12">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="h-[1px] w-10 bg-[#C8A870]" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#DFC390]">
                04 · Our Craftsmanship
              </span>
            </div>
            <h2 className="font-serif-luxury font-light text-4xl sm:text-5xl lg:text-[3.8rem] leading-[1.03] text-[#FAF6F0]">
              Four Rituals of{' '}
              <em className="italic text-[#DFC390]">Maggam Precision.</em>
            </h2>
          </div>

          <p className="font-serif-luxury italic text-xl text-[#DFC390]">
            {activeStage.step}
          </p>
        </div>

        {/* Automatic Monograph Carousel Grid */}
        <div className="craft-entrance mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Narrative Column */}
          <div className="order-2 lg:order-1 lg:col-span-5 space-y-10">
            <div className="min-h-[260px] sm:min-h-[280px] flex flex-col justify-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeStage.roman}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
                  className="space-y-5"
                >
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#E6DAC8]/60">
                    Stage {activeStage.step} · {activeStage.subtitle}
                  </p>

                  <span className="font-serif-luxury italic font-light text-6xl sm:text-7xl text-[#C8A870]/45 leading-none block">
                    {activeStage.roman}.
                  </span>

                  <h3 className="font-serif-luxury font-light text-3xl sm:text-4xl xl:text-[3.1rem] leading-[1.08] text-[#FAF6F0]">
                    {activeStage.title}
                  </h3>

                  <p className="text-sm sm:text-[15.5px] text-[#E6DAC8]/82 font-light leading-[1.9] max-w-md">
                    {activeStage.description}
                  </p>

                  <div className="pt-3 inline-flex items-center border-t border-[#C8A870]/35">
                    <span className="text-[10px] uppercase tracking-[0.28em] text-[#DFC390]">
                      {activeStage.detailMetric}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Live Timed Roman Numeral Progress Indicators */}
            <div className="pt-6 border-t border-[#FAF6F0]/14 flex items-center gap-8 sm:gap-10">
              {CRAFT_STAGES.map((st, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={st.roman}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View stage ${st.roman}: ${st.title}`}
                    className={`text-left transition-colors duration-300 cursor-pointer focus:outline-none ${
                      isActive
                        ? 'text-[#DFC390]'
                        : 'text-[#FAF6F0]/38 hover:text-[#FAF6F0]/75'
                    }`}
                  >
                    <span className="font-serif-luxury text-2xl block">
                      {st.roman}
                    </span>
                    <span className="relative mt-2 block h-[1.5px] w-11 bg-[#FAF6F0]/18 overflow-hidden">
                      {isActive && (
                        <motion.span
                          key={`${activeIndex}-${isPaused ? 'paused' : 'play'}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: isPaused ? 0.5 : 1 }}
                          transition={{
                            duration: isPaused ? 0.3 : AUTO_INTERVAL_MS / 1000,
                            ease: 'linear',
                          }}
                          className="absolute inset-0 bg-[#DFC390] origin-left block"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Large-Format Auto-Transitioning Editorial Image Stage */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#261815] border border-[#C8A870]/22">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeStage.roman}
                  initial={{ opacity: 0.2, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.15, scale: 1.02 }}
                  transition={{ duration: 0.75, ease: [0.19, 1, 0.22, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeStage.image}
                    alt={activeStage.title}
                    className={`h-full w-full object-cover ${
                      activeStage.imagePosition || 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B110F]/40 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
