import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PREFERRED_DESIGN_OPTIONS } from '../data/atelierData';
import { MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CustomOrdersSectionProps {
  selectedDesign: string;
}

const PROCESS_STEPS = [
  {
    num: 'I',
    title: 'Share Your Saree & Vision',
    text: 'Tell us your occasion, saree weave, and inspiration—in studio or over private WhatsApp video.',
  },
  {
    num: 'II',
    title: 'Sketch & Shade Approval',
    text: 'We hand-draft your neckline motif and match pure mulberry silk threads & antique zari 1:1.',
  },
  {
    num: 'III',
    title: 'Adda Craft & Couture Fit',
    text: 'Receive curated progress views from the wooden frame before precision tailoring & dispatch.',
  },
];

export const CustomOrdersSection: React.FC<CustomOrdersSectionProps> = ({
  selectedDesign,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDesign, setPreferredDesign] = useState(
    selectedDesign || PREFERRED_DESIGN_OPTIONS[0]
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedDesign) {
      setPreferredDesign(selectedDesign);
      setSubmitted(false);
    }
  }, [selectedDesign]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.custom-mask-line', {
        yPercent: 112,
        opacity: 0,
        duration: 1.15,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      });

      gsap.from('.custom-fade', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/919000048200?text=${encodeURIComponent(
    `Hello Emporium Atelier, I would like to enquire about a custom design.\nName: ${
      name || 'Client'
    }\nPhone: ${phone || 'N/A'}\nPreferred Design: ${preferredDesign}\nMessage: ${
      message || 'Please share appointment availability.'
    }`
  )}`;

  const designOptions = PREFERRED_DESIGN_OPTIONS.includes(preferredDesign)
    ? PREFERRED_DESIGN_OPTIONS
    : [preferredDesign, ...PREFERRED_DESIGN_OPTIONS];

  return (
    <section
      id="custom-orders"
      ref={sectionRef}
      className="relative py-28 sm:py-40 bg-[#F3ECE1] text-[#261815]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left: Bespoke Commission Narrative & Rituals */}
          <div className="lg:col-span-5 space-y-11">
            <div className="space-y-6">
              <div className="custom-fade flex items-center gap-4">
                <span className="h-[1px] w-10 bg-[#4A121C]" />
                <span className="text-[11px] uppercase tracking-[0.32em] text-[#4A121C] font-medium">
                  06 · Bespoke Commissions
                </span>
              </div>

              <h2 className="font-serif-luxury font-light tracking-[-0.025em] leading-[1.02] text-4xl sm:text-5xl lg:text-[3.85rem] text-[#261815]">
                <span className="block overflow-hidden pb-1">
                  <span className="custom-mask-line block">
                    Commission a Piece
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="custom-mask-line block">
                    <em className="italic text-[#4A121C]">Uniquely Yours.</em>
                  </span>
                </span>
              </h2>

              <p className="custom-fade text-sm sm:text-[15.5px] text-[#5A4A44] font-light leading-[1.85]">
                Share your wedding date, saree shades, or preferred motif. Our
                senior Maggam couture stylist will personally guide you through
                hand-drawn sketches, thread palettes, and tailored fittings.
              </p>
            </div>

            <div className="custom-fade space-y-7 pt-6 border-t border-[#261815]/14">
              {PROCESS_STEPS.map((step) => (
                <div key={step.num} className="flex items-baseline gap-6">
                  <span className="font-serif-luxury italic text-2xl text-[#8C6E45] w-7 shrink-0">
                    {step.num}.
                  </span>
                  <div>
                    <h3 className="font-serif-luxury text-2xl text-[#261815]">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6C5952] font-light mt-1 leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Minimal Architectural Atelier Enquiry Sheet */}
          <div className="custom-fade lg:col-span-7 bg-[#FAF6F0] border border-[#261815]/10 p-7 sm:p-12 lg:p-16">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-9">
                <div className="pb-5 border-b border-[#261815]/12 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#8C6E45]">
                      Private Atelier Enquiry
                    </p>
                    <p className="font-serif-luxury font-light text-3xl text-[#261815] mt-1">
                      Book Your Custom Design
                    </p>
                  </div>
                  <span className="hidden sm:inline text-[10px] uppercase tracking-[0.24em] text-[#8C6E45]">
                    Response within 2 hrs
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-9">
                  <div>
                    <label
                      htmlFor="custom-name"
                      className="block text-[10px] uppercase tracking-[0.26em] text-[#6C5952] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="custom-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ananya Reddy"
                      className="w-full bg-transparent border-b border-[#261815]/22 py-3.5 text-sm text-[#261815] placeholder:text-[#9E8B82] focus:outline-none focus:border-[#4A121C] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="custom-phone"
                      className="block text-[10px] uppercase tracking-[0.26em] text-[#6C5952] mb-2"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="custom-phone"
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-transparent border-b border-[#261815]/22 py-3.5 text-sm text-[#261815] placeholder:text-[#9E8B82] focus:outline-none focus:border-[#4A121C] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-design"
                    className="block text-[10px] uppercase tracking-[0.26em] text-[#6C5952] mb-2"
                  >
                    Preferred Design *
                  </label>
                  <select
                    id="custom-design"
                    value={preferredDesign}
                    onChange={(e) => setPreferredDesign(e.target.value)}
                    className="w-full bg-transparent border-b border-[#261815]/22 py-3.5 text-sm text-[#261815] focus:outline-none focus:border-[#4A121C] transition-colors cursor-pointer"
                  >
                    {designOptions.map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="bg-[#FAF6F0] text-[#261815]"
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="custom-message"
                    className="block text-[10px] uppercase tracking-[0.26em] text-[#6C5952] mb-2"
                  >
                    Message &amp; Saree Details
                  </label>
                  <textarea
                    id="custom-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your saree colour, wedding or event date, neckline preference, or custom motif ideas..."
                    className="w-full bg-transparent border-b border-[#261815]/22 py-3.5 text-sm text-[#261815] placeholder:text-[#9E8B82] focus:outline-none focus:border-[#4A121C] transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <button
                    type="submit"
                    style={{ ['--btn-hover-bg' as string]: '#261815' }}
                    className="couture-btn inline-flex items-center justify-center gap-4 bg-[#4A121C] text-[#FAF6F0] px-9 py-4 text-[11px] uppercase tracking-[0.26em] font-medium transition-colors cursor-pointer"
                  >
                    <span>Submit Design Enquiry</span>
                    <span className="text-sm leading-none">→</span>
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 border border-[#261815]/22 text-[#261815] px-6 py-4 text-[11px] uppercase tracking-[0.22em] font-medium hover:border-[#4A121C] hover:text-[#4A121C] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Directly</span>
                  </a>
                </div>
              </form>
            ) : (
              <div className="py-14 text-center space-y-6">
                <p className="font-serif-luxury italic text-5xl text-[#4A121C]">
                  Merci.
                </p>
                <div className="space-y-2.5">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#8C6E45]">
                    Commission Enquiry Received
                  </p>
                  <h3 className="font-serif-luxury font-light text-3xl sm:text-4xl text-[#261815]">
                    We look forward to crafting for you, {name}.
                  </h3>
                  <p className="text-sm text-[#5A4A44] max-w-md mx-auto leading-relaxed font-light">
                    Our bridal couture stylist will reach out on{' '}
                    <span className="text-[#261815] font-medium">{phone}</span>{' '}
                    regarding your{' '}
                    <span className="text-[#4A121C] font-medium">
                      {preferredDesign}
                    </span>
                    .
                  </p>
                </div>

                <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ ['--btn-hover-bg' as string]: '#261815' }}
                    className="couture-btn inline-flex items-center gap-2.5 bg-[#4A121C] text-[#FAF6F0] px-7 py-3.5 text-[11px] uppercase tracking-[0.24em] font-medium"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="border border-[#261815]/25 px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#261815] hover:border-[#4A121C] cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
