'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { gsap } from '@/lib/gsap';

declare global { interface Window { __motion?: boolean } }

/**
 * One place that starts all scroll motion, so sections can stay server components:
 *   data-reveal        entrances, see app/motion.css
 *   data-parallax="8"  drifts by that many percent of its own height while it crosses the screen (wide screens only)
 *   data-draw          the custom property --draw runs from 0 to 1 while the element crosses the screen
 */
export default function MotionRoot() {
  const path = usePathname();
  useEffect(() => {
    window.__motion = true;
    const io = new IntersectionObserver(
      (list) => {
        for (const e of list) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    );

    const observeAll = () => {
      document.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => io.observe(el));
    };
    observeAll();

    // Watch for dynamically mounted/filtered items (e.g. ProjectBrowser filters) so they never remain unrevealed.
    const mo = new MutationObserver(() => observeAll());
    mo.observe(document.body, { childList: true, subtree: true });

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-draw]').forEach((el) => {
        gsap.fromTo(
          el,
          { '--draw': 0 },
          { '--draw': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 88%', end: 'bottom 74%', scrub: 0.6 } },
        );
      });
    });
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const v = Number(el.dataset.parallax), top = 'parallaxTop' in el.dataset;
        const trigger = el.parentElement!;
        gsap.fromTo(
          el,
          { yPercent: top ? 0 : -v },
          { yPercent: v, ease: 'none', scrollTrigger: { trigger, start: top ? 'top top' : 'top bottom', end: 'bottom top', scrub: true } },
        );
      });
    });

    return () => {
      io.disconnect();
      mo.disconnect();
      mm.revert();
    };
  }, [path]);
  return null;
}
