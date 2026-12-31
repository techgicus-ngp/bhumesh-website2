'use client';
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

/**
 * The surveyor's marker that follows the mouse: a dot on the pointer and a ring that trails behind it.
 *   - over links and buttons the ring opens
 *   - over anything with data-cursor="View" it becomes a disc with that word
 *   - elements with data-follow="14" lean up to 14 pixels away from the mouse, which gives the opening photo depth
 * The normal pointer stays. Touch screens and visitors who ask for less motion never see any of this.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null), dot = useRef<HTMLDivElement>(null), word = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const r = ring.current!, d = dot.current!;
      gsap.set([r, d], { xPercent: -50, yPercent: -50 });
      const to = (el: Element, k: string, duration: number) => gsap.quickTo(el, k, { duration, ease: 'power3' });
      const rx = to(r, 'x', 0.55), ry = to(r, 'y', 0.55), dx = to(d, 'x', 0.12), dy = to(d, 'y', 0.12);
      let shown = false, x = 0, y = 0;
      /** What the mouse is over decides the shape. Read again after scrolling, because the page moves under a still mouse. */
      const read = (t: Element | null) => {
        const label = t?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor;
        r.dataset.state = label ? 'word' : t?.closest('a, button, summary, label, select, [role="button"]') ? 'open' : t?.closest('input, textarea') ? 'off' : '';
        if (label) word.current!.textContent = label;
        if (label) d.dataset.off = ''; else delete d.dataset.off;
      };
      const follow = () => {
        document.querySelectorAll<HTMLElement>('[data-follow]').forEach((el) => {
          const box = el.getBoundingClientRect();
          if (box.bottom < 0) return;
          const v = Number(el.dataset.follow);
          gsap.to(el, { x: -(x / innerWidth - 0.5) * 2 * v, y: -(y / innerHeight - 0.5) * v, duration: 1.2, ease: 'power3.out', overwrite: 'auto' });
        });
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        x = e.clientX; y = e.clientY;
        if (!shown) { shown = true; gsap.set([r, d], { x, y }); document.documentElement.dataset.marker = ''; }
        rx(x); ry(y); dx(x); dy(y);
        read(e.target as Element); follow();
      };
      const scroll = () => { if (shown) read(document.elementFromPoint(x, y)); };
      const leave = () => { shown = false; delete document.documentElement.dataset.marker; };
      const press = () => { r.dataset.down = ''; }, release = () => { delete r.dataset.down; };
      window.addEventListener('pointermove', move, { passive: true });
      window.addEventListener('scroll', scroll, { passive: true });
      window.addEventListener('pointerdown', press); window.addEventListener('pointerup', release);
      document.documentElement.addEventListener('pointerleave', leave);
      return () => {
        leave();
        window.removeEventListener('pointermove', move); window.removeEventListener('scroll', scroll);
        window.removeEventListener('pointerdown', press); window.removeEventListener('pointerup', release);
        document.documentElement.removeEventListener('pointerleave', leave);
      };
    });
    return () => mm.revert();
  }, []);
  return (
    <div aria-hidden="true" className="marker">
      <div ref={ring} className="marker-ring"><i><span ref={word} /></i></div>
      <div ref={dot} className="marker-dot" />
    </div>
  );
}
