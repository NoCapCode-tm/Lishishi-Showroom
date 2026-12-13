import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

gsap.defaults({
  ease: 'power3.out',
  duration: 0.85
});

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function refreshScrollTriggers() {
  if (typeof window === 'undefined') return;
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}

export { gsap, ScrollTrigger };
