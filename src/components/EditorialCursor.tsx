import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export const EditorialCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on precision desktop pointers (never on mobile/touch)
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    if (!mq.matches) return;

    const ring = ringRef.current;
    if (!ring) return;

    const xTo = gsap.quickTo(ring, 'x', { duration: 0.42, ease: 'power3.out' });
    const yTo = gsap.quickTo(ring, 'y', { duration: 0.42, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest<HTMLElement>('[data-cursor]');
      setLabel(cursorHost?.dataset.cursor || '');
    };

    const onLeave = () => {
      setVisible(false);
      setLabel('');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [visible]);

  const isExpanded = Boolean(label);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[95] -translate-x-1/2 -translate-y-1/2 rounded-full hidden lg:flex items-center justify-center transition-[width,height,background-color,border-color,opacity] duration-300 ease-out ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${
        isExpanded
          ? 'h-20 w-20 bg-[#4A121C]/92 border border-[#DFC390]/60 text-[#FAF6F0] backdrop-blur-sm'
          : 'h-7 w-7 bg-transparent border border-[#C8A870]/70'
      }`}
    >
      {isExpanded && (
        <span className="text-[9px] uppercase tracking-[0.26em] font-medium">
          {label}
        </span>
      )}
    </div>
  );
};

