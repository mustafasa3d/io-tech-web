'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export default function ScrollToSection() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const scrollTo = searchParams.get('scrollTo');

    if (scrollTo) {
      // Reset scroll position first
      window.scrollTo(0, 0);

      const handleScroll = () => {
        const element = document.getElementById(scrollTo);
        if (element) {
          const yOffset = -190; // adjust for your fixed header
          const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      };

      // Wait for page transition and DOM render
      setTimeout(handleScroll, 200);
    }
  }, [searchParams]);

  return null;
}
