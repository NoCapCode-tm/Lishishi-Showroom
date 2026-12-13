import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion, refreshScrollTriggers } from './gsapConfig';

export function PageTransition({ children }) {
  const location = useLocation();
  const wrapperRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      refreshScrollTriggers();
    }, 120);
    return () => clearTimeout(timer);
  }, [location.pathname]);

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
