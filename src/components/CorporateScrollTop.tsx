/**
 * @file src/corporate/components/CorporateScrollTop.tsx
 * @description Nút cuộn về đầu trang độc lập cho Corporate Landing Page.
 */

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronsUp } from 'lucide-react';

export const CorporateScrollTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible((window.scrollY || document.documentElement.scrollTop || 0) > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible || typeof document === 'undefined') return null;

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return createPortal(
    <div
      style={{ position: 'fixed', right: '16px', zIndex: 45 }}
      className="bottom-[68px] md:bottom-5"
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Cuộn lên đầu trang"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-black px-4 text-xs font-bold text-white shadow-lg transition-colors hover:bg-[#27272A] sm:min-h-12 sm:px-5 sm:text-sm cursor-pointer"
      >
        <span>Lên đầu</span>
        <ChevronsUp className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
      </button>
    </div>,
    document.body
  );
};
