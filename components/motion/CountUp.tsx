'use client';
import { useEffect, useRef } from 'react';
import { reducedMotion } from '@/lib/device';

/** Counts to the number inside the text ("3,000+", "90%") once, when it comes into view. The page is served with the final value. */
export default function CountUp({ value, from = 0 }: { value: string; from?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!, digits = value.match(/[\d,]+/)?.[0];
    if (!digits || reducedMotion()) return;
    const end = Number(digits.replace(/,/g, '')), comma = digits.includes(',');
    let raf = 0;
    const show = (n: number) => { el.textContent = value.replace(digits, comma ? n.toLocaleString('en-IN') : String(n)); };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), ms = 1300;
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / ms), k = 1 - Math.pow(1 - t, 4);
        show(Math.round(from + (end - from) * k));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = value; };
  }, [value, from]);
  // Screen readers get the plain value once. The hidden copy keeps the width, so nothing shifts while it counts.
  return <><span className="sr-only">{value}</span><span aria-hidden="true" className="inline-grid"><span className="invisible col-start-1 row-start-1">{value}</span><span ref={ref} className="col-start-1 row-start-1">{value}</span></span></>;
}
