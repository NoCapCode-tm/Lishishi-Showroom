import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion, refreshScrollTriggers } from './gsapConfig';

function scrollWindowToTopInstant() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  } catch {
    window.scrollTo(0, 0);
  }
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function PageTransition({ children }) {
  const location = useLocation();
  const wrapperRef = useRef(null);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1));
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        scrollWindowToTopInstant();
      }
    } else {
      scrollWindowToTopInstant();
    }

    const timer = setTimeout(() => {
      refreshScrollTriggers();
    }, 120);
    return () => clearTimeout(timer);
  }, [location.pathname, location.search, location.hash, location.key]);

  useGSAP(
    () => {
      if (!wrapperRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        wrapperRef.current,
        { opacity: 0.01, y: 12 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform' }
      );
    },
    { scope: wrapperRef, dependencies: [location.pathname] }
  );

  return (
    <div ref={wrapperRef} key={location.pathname}>
      {children}
    </div>
  );
}
