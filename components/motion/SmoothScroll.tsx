'use client';
import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { reducedMotion } from '@/lib/device';

let lenis: Lenis | null = null;

/** Scrolls to an element or a position. Works with or without smooth scrolling. */
export function scrollTo(target: string | number) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (el === null) return false;
  // Measure again first: after a change of page the old page height would cut the journey short. Stop below the bar.
  if (lenis) { lenis.resize(); lenis.scrollTo(el as HTMLElement | number, { duration: 1.4, offset: typeof el === 'number' ? 0 : -(document.querySelector('header')?.offsetHeight ?? 0) }); }
  else if (typeof el === 'number') window.scrollTo(0, el);
  else el.scrollIntoView();
  return true;
}
export const pauseScroll = (on: boolean) => (on ? lenis?.stop() : lenis?.start());

const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function SmoothScroll() {
  const path = usePathname();
  // A link can be clicked while the page still glides. The glide ends here, so the new page opens at its top.
  useLayout(() => { if (lenis && !lenis.isStopped) { lenis.stop(); lenis.start(); } }, [path]);
  useEffect(() => {
    if (reducedMotion()) return;
    const l = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
    lenis = l;
    l.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis = null; };
  }, []);
  return null;
}
