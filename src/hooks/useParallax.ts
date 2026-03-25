import { useEffect } from 'react';

export function useParallax() {
  useEffect(() => {
    const onScroll = () => {
      const offset = window.scrollY;
      document.documentElement.style.setProperty('--scroll-y', String(offset));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}
