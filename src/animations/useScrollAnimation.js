import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsapConfig';

/**
 * Bidirectional GSAP ScrollTrigger orchestration (top-to-bottom AND bottom-to-top).
 * Keeps resting visibility intact (never leaves unvisited sections trapped at opacity: 0)
 * while choreographing directional entrances on both onEnter and onEnterBack,
 * scrubbed parallax, staggered groups, and RTL-aware hairline rule draws.
 */
export function useBidirectionalScroll(deps = []) {
  const scopeRef = useRef(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      if (prefersReducedMotion()) {
        gsap.set(
          root.querySelectorAll(
            '[data-gsap="hero"], [data-gsap="reveal"], [data-gsap="stagger"], [data-gsap="line"], [data-gsap="media"]'
          ),
          { clearProps: 'all', opacity: 1 }
        );
        return;
      }

      const isRtl = document.documentElement.dir === 'rtl';

      // Immediate Hero choreography on page enter
      const heroItems = root.querySelectorAll('[data-gsap="hero"]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { opacity: 0.1, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          }
        );
      }

      // Bidirectional text & block transitions (top -> bottom AND bottom -> top)
      const revealEls = root.querySelectorAll('[data-gsap="reveal"]');
      revealEls.forEach((el) => {
        const delay = Number(el.getAttribute('data-gsap-delay') || 0);

        ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          end: 'bottom 8%',
          onEnter: () => {
            gsap.fromTo(
              el,
              { opacity: 0.2, y: 26 },
              {
                opacity: 1,
                y: 0,
                duration: 0.78,
                delay,
                ease: 'power3.out',
                overwrite: 'auto',
                clearProps: 'transform'
              }
            );
          },
          onEnterBack: () => {
            gsap.fromTo(
              el,
              { opacity: 0.2, y: -24 },
              {
                opacity: 1,
                y: 0,
                duration: 0.75,
                delay,
                ease: 'power3.out',
                overwrite: 'auto',
                clearProps: 'transform'
              }
            );
          }
        });
      });

      // Staggered group children (cards, capability rows, columns, footer cols)
      const staggerGroups = root.querySelectorAll('[data-gsap="stagger"]');
      staggerGroups.forEach((group) => {
        const items = group.querySelectorAll('[data-gsap-item]');
        if (!items.length) return;

        ScrollTrigger.create({
          trigger: group,
          start: 'top 90%',
          end: 'bottom 10%',
          onEnter: () => {
            gsap.fromTo(
              items,
              { opacity: 0.2, y: 22 },
              {
                opacity: 1,
                y: 0,
                duration: 0.72,
                stagger: 0.07,
                ease: 'power3.out',
                overwrite: 'auto',
                clearProps: 'transform'
              }
            );
          },
          onEnterBack: () => {
            gsap.fromTo(
              items,
              { opacity: 0.2, y: -20 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: { each: 0.06, from: 'end' },
                ease: 'power3.out',
                overwrite: 'auto',
                clearProps: 'transform'
              }
            );
          }
        });
      });

      // Hairline horizontal rule draws
      const lines = root.querySelectorAll('[data-gsap="line"]');
      lines.forEach((line) => {
        gsap.set(line, {
          transformOrigin: isRtl ? 'right center' : 'left center'
        });

        ScrollTrigger.create({
          trigger: line,
          start: 'top 94%',
          end: 'bottom 6%',
          onEnter: () => {
            gsap.fromTo(
              line,
              { scaleX: 0.15 },
              { scaleX: 1, duration: 0.85, ease: 'power3.out', overwrite: 'auto' }
            );
          },
          onEnterBack: () => {
            gsap.fromTo(
              line,
              { scaleX: 0.15 },
              { scaleX: 1, duration: 0.8, ease: 'power3.out', overwrite: 'auto' }
            );
          }
        });
      });

      // Media subtle scale & reveal
      const mediaEls = root.querySelectorAll('[data-gsap="media"]');
      mediaEls.forEach((media) => {
        ScrollTrigger.create({
          trigger: media,
          start: 'top 92%',
          end: 'bottom 8%',
          onEnter: () => {
            gsap.fromTo(
              media,
              { opacity: 0.65, scale: 1.03 },
              { opacity: 1, scale: 1, duration: 0.95, ease: 'power3.out', overwrite: 'auto' }
            );
          },
          onEnterBack: () => {
            gsap.fromTo(
              media,
              { opacity: 0.65, scale: 1.03 },
              { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out', overwrite: 'auto' }
            );
          }
        });
      });

      // Bidirectional scrub parallax
      const parallaxEls = root.querySelectorAll('[data-gsap="parallax"]');
      parallaxEls.forEach((el) => {
        const shift = Number(el.getAttribute('data-gsap-shift') || 5);
        gsap.fromTo(
          el,
          { yPercent: -shift },
          {
            yPercent: shift,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85
            }
          }
        );
      });
    },
    { scope: scopeRef, dependencies: deps, revertOnUpdate: true }
  );

  return scopeRef;
}
