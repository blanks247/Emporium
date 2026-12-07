import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  MessageCircle,
  Clock,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ContactFooterProps {
  onNavigate: (sectionId: string) => void;
}

const WHATSAPP_LINK =
  'https://wa.me/919000048200?text=Hello%20Emporium%20Atelier%2C%20I%20would%20like%20to%20enquire%20about%20custom%20Maggam%20blouse%20%26%20bridal%20designs.';

const INSTAGRAM_LINK = 'https://instagram.com/emporium.maggamatelier';

export const ContactFooter: React.FC<ContactFooterProps> = ({ onNavigate }) => {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { yPercent: 35, opacity: 0.04 },
        {
          yPercent: 0,
          opacity: 0.16,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 75%',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative bg-[#1B110F] text-[#FAF6F0] pt-28 sm:pt-36 pb-12 overflow-hidden border-t border-[#C8A870]/20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Top Editorial Contact & WhatsApp Invitation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 border-b border-[#FAF6F0]/12 items-end">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-4">
              <span className="h-[1px] w-10 bg-[#C8A870]" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#DFC390]">
                08 · Contact &amp; Atelier
              </span>
            </div>
            <h2 className="font-serif-luxury font-light text-4xl sm:text-5xl lg:text-[4.2rem] leading-[1.02]">
              Begin Your Bespoke{' '}
              <em className="italic text-[#DFC390]">Maggam Story.</em>
            </h2>
            <p className="text-sm sm:text-[15.5px] text-[#E6DAC8]/75 font-light max-w-xl leading-[1.85]">
              Visit our flagship atelier in Jubilee Hills for a private fabric
              and zari consultation, or reach us on WhatsApp for guided
              worldwide bridal commissions.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              style={{ ['--btn-hover-bg' as string]: '#FAF6F0' }}
              className="couture-btn inline-flex items-center gap-3 bg-[#C8A870] text-[#1B110F] px-8 py-4 text-[11px] uppercase tracking-[0.26em] font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
              <span className="text-sm leading-none">↗</span>
            </a>

            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 border border-[#FAF6F0]/25 text-[#FAF6F0] px-7 py-4 text-[11px] uppercase tracking-[0.26em] font-medium hover:border-[#DFC390] hover:text-[#DFC390] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        {/* Contact Details & Maison Directory */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-[#FAF6F0]/12 text-sm">
          <div className="space-y-3.5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#DFC390]">
              Flagship Atelier
            </p>
            <p className="text-[#E6DAC8]/85 font-light leading-relaxed flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C8A870] shrink-0 mt-1" />
              <span>
                Plot 48, Road No. 36, Jubilee Hills,
                <br />
                Hyderabad, Telangana 500033
              </span>
            </p>
            <p className="text-xs text-[#E6DAC8]/55 flex items-center gap-2.5 pt-1">
              <Clock className="w-3.5 h-3.5 text-[#C8A870] shrink-0" />
              <span>Tue – Sun · 10:30 AM – 8:00 PM</span>
            </p>
          </div>

          <div className="space-y-3.5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#DFC390]">
              Atelier Concierge
            </p>
            <a
              href="tel:+919000048200"
              className="text-[#E6DAC8]/85 hover:text-[#DFC390] font-light flex items-center gap-2.5 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C8A870] shrink-0" />
              <span>+91 90000 48200</span>
            </a>
            <a
              href="mailto:atelier@emporiummaggam.com"
              className="text-[#E6DAC8]/85 hover:text-[#DFC390] font-light flex items-center gap-2.5 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#C8A870] shrink-0" />
              <span>atelier@emporiummaggam.com</span>
            </a>
            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noreferrer"
              className="text-[#E6DAC8]/85 hover:text-[#DFC390] font-light flex items-center gap-2.5 transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#C8A870] shrink-0" />
              <span>@emporium.maggamatelier</span>
            </a>
          </div>

          <div className="space-y-3.5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#DFC390]">
              Disciplines
            </p>
            <ul className="space-y-2.5 text-[#E6DAC8]/75 font-light">
              {[
                'Bridal Blouses',
                'Maggam Work Blouses',
                'Aari Work',
                'Designer Sarees',
                'Contemporary Designs',
              ].map((label) => (
                <li key={label}>
                  <button
                    onClick={() => onNavigate('collections')}
                    className="editorial-link hover:text-[#DFC390] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3.5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#DFC390]">
              Maison
            </p>
            <ul className="space-y-2.5 text-[#E6DAC8]/75 font-light">
              {[
                { label: 'About Us', id: 'about' },
                { label: 'Signature Archive', id: 'signatures' },
                { label: 'Our Craftsmanship', id: 'craftsmanship' },
                { label: 'Bridal Collection', id: 'bridal' },
                { label: 'Custom Orders', id: 'custom-orders' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="editorial-link hover:text-[#DFC390] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Scrubbed Monumental Maison Wordmark */}
        <div className="pt-12 overflow-hidden">
          <p
            ref={wordmarkRef}
            className="font-serif-luxury font-light tracking-[0.22em] text-center text-[clamp(3.2rem,12vw,11rem)] text-[#FAF6F0] leading-[0.88] select-none gpu-layer"
          >
            EMPORIUM
          </p>
          <p className="mt-8 text-[10px] uppercase tracking-[0.22em] text-[#E6DAC8]/45 text-center">
            © {new Date().getFullYear()} Emporium Maggam Works Atelier ·
            Handcrafted in Hyderabad · Worldwide Insured Shipping
          </p>
        </div>
      </div>
    </footer>
  );
};
