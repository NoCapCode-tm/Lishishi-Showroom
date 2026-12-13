import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsapConfig';

/**
 * Attaches bidirectional (top-to-bottom AND bottom-to-top) GSAP ScrollTrigger animations
 * across all annotated elements inside a section or page container:
 * - [data-gsap="hero"]: immediate top-of-page reveal
 * - [data-gsap="reveal"]: bidirectional vertical reveal onEnter & onEnterBack
 * - [data-gsap="stagger"]: staggered card/row reveal onEnter & onEnterBack
 * - [data-gsap="line"]: horizontal hairline draw (RTL-aware) onEnter & onEnterBack
 * - [data-gsap="media"]: subtle scale/opacity image curtain reveal
 * - [data-gsap="parallax"]: bidirectional scrub vertical parallax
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
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform'
          }
        );
      }

      // Bidirectional text & block reveals (top -> bottom AND bottom -> top)
      const revealEls = root.querySelectorAll('[data-gsap="reveal"]');
      revealEls.forEach((el) => {
        const delay = Number(el.getAttribute('data-gsap-delay') || 0);
        const rect = el.getBoundingClientRect();
        const initiallyVisible = rect.top < window.innerHeight * 0.9;

        if (initiallyVisible) {
          gsap.fromTo(
            el,
            { opacity: 0, y: 22 },
            { opacity: 1, y: 0, duration: 0.8, delay, ease: 'power3.out' }
          );
        } else {
          gsap.set(el, { opacity: 0, y: 26 });
        }

        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          end: 'bottom 10%',
          onEnter: () => {
            gsap.fromTo(
              el,
              { opacity: 0.15, y: 26 },
              { opacity: 1, y: 0, duration: 0.8, delay, ease: 'power3.out', overwrite: 'auto' }
            );
          },
          onEnterBack: () => {
            gsap.fromTo(
              el,
              { opacity: 0.15, y: -24 },
              { opacity: 1, y: 0, duration: 0.75, delay, ease: 'power3.out', overwrite: 'auto' }
            );
          },
          onLeave: () => {
            gsap.to(el, { opacity: 0.2, y: -14, duration: 0.45, ease: 'power2.in', overwrite: 'auto' });
          },
          onLeaveBack: () => {
            gsap.to(el, { opacity: 0.2, y: 14, duration: 0.45, ease: 'power2.in', overwrite: 'auto' });
          }
        });
      });

      // Staggered group children (cards, capability rows, columns, footer cols)
      const staggerGroups = root.querySelectorAll('[data-gsap="stagger"]');
      staggerGroups.forEach((group) => {
        const items = group.querySelectorAll('[data-gsap-item]');
        if (!items.length) return;

        gsap.set(items, { opacity: 0, y: 24 });

        ScrollTrigger.create({
          trigger: group,
          start: 'top 88%',
          end: 'bottom 12%',
          onEnter: () => {
            gsap.fromTo(
              items,
              { opacity: 0.15, y: 24 },
              {
                opacity: 1,
                y: 0,
                duration: 0.75,
                stagger: 0.07,
                ease: 'power3.out',
                overwrite: 'auto'
              }
            );
          },
          onEnterBack: () => {
            gsap.fromTo(
              items,
              { opacity: 0.15, y: -22 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: { each: 0.06, from: 'end' },
                ease: 'power3.out',
                overwrite: 'auto'
              }
            );
          },
          onLeave: () => {
            gsap.to(items, { opacity: 0.22, y: -12, duration: 0.4, stagger: 0.03, overwrite: 'auto' });
          },
          onLeaveBack: () => {
            gsap.to(items, { opacity: 0.22, y: 12, duration: 0.4, stagger: 0.03, overwrite: 'auto' });
          }
        });
      });

      // Hairline horizontal rule draws
      const lines = root.querySelectorAll('[data-gsap="line"]');
      lines.forEach((line) => {
        gsap.set(line, {
          scaleX: 0,
          transformOrigin: isRtl ? 'right center' : 'left center'
        });

        ScrollTrigger.create({
          trigger: line,
          start: 'top 92%',
          end: 'bottom 8%',
          onEnter: () => {
            gsap.to(line, { scaleX: 1, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
          },
          onEnterBack: () => {
            gsap.to(line, { scaleX: 1, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
          },
          onLeave: () => {
            gsap.to(line, { scaleX: 0.15, duration: 0.45, ease: 'power2.in', overwrite: 'auto' });
          },
          onLeaveBack: () => {
            gsap.to(line, { scaleX: 0.15, duration: 0.45, ease: 'power2.in', overwrite: 'auto' });
          }
        });
      });

      // Media subtle scale & reveal
      const mediaEls = root.querySelectorAll('[data-gsap="media"]');
      mediaEls.forEach((media) => {
        const rect = media.getBoundingClientRect();
        if (rect.top >= window.innerHeight * 0.92) {
          gsap.set(media, { opacity: 0.2, scale: 1.04 });
        }
        ScrollTrigger.create({
          trigger: media,
          start: 'top 92%',
          end: 'bottom 8%',
          onEnter: () => {
            gsap.to(media, { opacity: 1, scale: 1, duration: 1.05, ease: 'power3.out', overwrite: 'auto' });
          },
          onEnterBack: () => {
            gsap.to(media, { opacity: 1, scale: 1, duration: 0.95, ease: 'power3.out', overwrite: 'auto' });
          },
          onLeave: () => {
            gsap.to(media, { opacity: 0.45, scale: 1.02, duration: 0.5, overwrite: 'auto' });
          },
          onLeaveBack: () => {
            gsap.to(media, { opacity: 0.45, scale: 1.02, duration: 0.5, overwrite: 'auto' });
          }
        });
      });

      // Bidirectional scrub parallax
      const parallaxEls = root.querySelectorAll('[data-gsap="parallax"]');
      parallaxEls.forEach((el) => {
        const shift = Number(el.getAttribute('data-gsap-shift') || 7);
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
