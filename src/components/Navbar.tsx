import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onMenuToggle?: (isOpen: boolean) => void;
}

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Collections', id: 'collections' },
  { label: 'Signatures', id: 'signatures' },
  { label: 'Craftsmanship', id: 'craftsmanship' },
  { label: 'Bridal', id: 'bridal' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onMenuToggle }) => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    onMenuToggle?.(mobileOpen);
  }, [mobileOpen, onMenuToggle]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 60);
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);

      // Subtle active section highlight
      const probe = y + window.innerHeight * 0.35;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probe) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FAF6F0]/92 backdrop-blur-md border-b border-[#261815]/10 py-3.5 text-[#261815]'
            : 'bg-transparent py-6 text-[#FAF6F0]'
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          {/* Maison Wordmark */}
          <button
            onClick={() => handleNav('hero')}
            className="text-left group cursor-pointer focus:outline-none"
            aria-label="Emporium Home"
          >
            <span className="font-serif-luxury text-xl sm:text-2xl tracking-[0.26em] font-medium block leading-none">
              EMPORIUM
            </span>
            <span
              className={`block text-[9px] uppercase tracking-[0.3em] mt-1 transition-colors ${
                scrolled ? 'text-[#8C6E45]' : 'text-[#DFC390]'
              }`}
            >
              Maggam Works Atelier
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`editorial-link text-[11px] uppercase tracking-[0.22em] font-medium transition-all cursor-pointer ${
                    isActive
                      ? scrolled
                        ? 'text-[#4A121C] opacity-100'
                        : 'text-[#DFC390] opacity-100'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNav('custom-orders')}
              style={{
                ['--btn-hover-bg' as string]: scrolled ? '#261815' : '#DFC390',
              }}
              className={`couture-btn hidden sm:inline-flex items-center px-6 py-2.5 text-[11px] uppercase tracking-[0.24em] font-medium border transition-colors duration-300 cursor-pointer ${
                scrolled
                  ? 'border-[#4A121C] bg-[#4A121C] text-[#FAF6F0] hover:border-[#261815]'
                  : 'border-[#DFC390]/75 text-[#FAF6F0] hover:text-[#1B110F] hover:border-[#DFC390]'
              }`}
            >
              Book Your Design
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 focus:outline-none cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Fine Champagne Gold Scroll Progress Line */}
        <div
          className="absolute bottom-0 left-0 h-[1.5px] bg-[#C8A870] transition-[width] duration-75"
          style={{ width: `${progress * 100}%` }}
        />
      </header>

      {/* Luxury Full-Screen Mobile Editorial Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#1B110F] text-[#FAF6F0] flex flex-col justify-between pt-28 pb-10 px-7 lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C8A870] mb-6">
                Navigation
              </p>
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleNav(item.id)}
                  className="block w-full text-left font-serif-luxury text-4xl font-light text-[#FAF6F0] hover:text-[#DFC390] py-2 border-b border-[#FAF6F0]/10 transition-colors cursor-pointer"
                >
                  <span className="text-xs font-sans-luxury tracking-[0.2em] text-[#C8A870] mr-4">
                    0{idx + 1}
                  </span>
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <div className="pt-8 space-y-5">
              <button
                onClick={() => handleNav('custom-orders')}
                className="w-full py-4 border border-[#C8A870] bg-[#4A121C] text-[#FAF6F0] text-xs uppercase tracking-[0.26em] font-medium hover:bg-[#C8A870] hover:text-[#1B110F] transition-colors cursor-pointer"
              >
                Book Your Design
              </button>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#C8A870]/75 text-center">
                Jubilee Hills, Hyderabad · Worldwide Couture Fitting
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
