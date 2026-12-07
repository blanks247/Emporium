import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { PageCurtain } from './components/PageCurtain';
import { EditorialCursor } from './components/EditorialCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CollectionsSection } from './components/CollectionsSection';
import { SignatureGallery } from './components/SignatureGallery';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { BridalShowcase } from './components/BridalShowcase';
import { CustomOrdersSection } from './components/CustomOrdersSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactFooter } from './components/ContactFooter';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedDesign, setSelectedDesign] = useState<string>('');
  const [scrollLocked, setScrollLocked] = useState<boolean>(false);

  // Smooth inertial scrolling via Lenis synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once fonts and hero imagery finish layout
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 550);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (scrollLocked) {
      lenisRef.current.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [scrollLocked]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.3 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireWithDesign = (designName: string) => {
    setSelectedDesign(designName);
    scrollToSection('custom-orders');
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF6F0] text-[#261815]">
      <div className="atelier-grain" aria-hidden="true" />
      <EditorialCursor />
      <PageCurtain />

      <Navbar onNavigate={scrollToSection} onMenuToggle={setScrollLocked} />

      <main>
        <HeroSection
          onExploreCollections={() => scrollToSection('collections')}
          onBookDesign={() => scrollToSection('custom-orders')}
        />

        <AboutSection />

        <CollectionsSection
          onEnquireCollection={handleEnquireWithDesign}
          onModalToggle={setScrollLocked}
        />

        <SignatureGallery onSelectSignature={handleEnquireWithDesign} />

        <CraftsmanshipSection />

        <BridalShowcase
          onBookBridal={() =>
            handleEnquireWithDesign('Complete Bridal Saree & Blouse Trousseau')
          }
        />

        <CustomOrdersSection selectedDesign={selectedDesign} />

        <TestimonialsSection />
      </main>

      <ContactFooter onNavigate={scrollToSection} />
    </div>
  );
}

export default App;
