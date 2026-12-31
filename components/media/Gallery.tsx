'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { pauseScroll } from '@/components/motion/SmoothScroll';
import Photo from './Photo';

export type Shot = { src: string; alt: string; title: string; detail?: string; /** Classes for its place in the grid. */ className?: string; /** Set by lib/justify. */ width?: string; ratio?: string; sizes?: string; position?: string };

/** Shows one photo in full. Arrow keys, swipe and the buttons change it, Escape closes it. */
function Lightbox({ shots, at, set }: { shots: Shot[]; at: number; set: (i: number) => void }) {
  const box = useRef<HTMLDialogElement>(null), down = useRef<number | null>(null);
  const open = at >= 0, s = shots[Math.max(0, at)];
  const go = useCallback((d: number) => set((at + d + shots.length) % shots.length), [at, set, shots.length]);
  const release = () => { pauseScroll(false); document.documentElement.style.overflow = ''; };
  useEffect(() => {
    const d = box.current!;
    if (open && !d.open) { d.showModal(); pauseScroll(true); document.documentElement.style.overflow = 'hidden'; }
    if (!open && d.open) d.close();
  }, [open]);
  useEffect(() => release, []);
  const btn = 'grid h-12 w-12 place-items-center rounded-full border border-ivory/40 text-2xl leading-none text-ivory transition-colors hover:bg-ivory hover:text-navy focus-visible:outline-ivory';
  return (
    <dialog
      ref={box} aria-label="Photo viewer" data-lenis-prevent
      className="lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-navy p-0 text-ivory"
      onClose={() => { release(); set(-1); }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      onPointerDown={(e) => { down.current = e.clientX; }}
      onPointerUp={(e) => { if (down.current === null) return; const d = e.clientX - down.current; down.current = null; if (Math.abs(d) > 60) go(d < 0 ? 1 : -1); }}
    >
      {open && (
        <div className="flex h-full flex-col">
          <div key={s.src} className="lightbox-photo grid min-h-0 flex-1 place-items-center p-4 md:p-10">
            <Photo src={s.src} alt={s.alt} sizes="100vw" priority className="max-h-full min-h-0 w-auto max-w-full select-none object-contain" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory/20 px-5 py-4 md:px-10">
            <p aria-live="polite" className="min-w-0 flex-1 leading-snug"><b className="font-semibold">{s.title}</b>{s.detail && <span className="block text-small text-ivory/75">{s.detail}</span>}</p>
            <div className="flex items-center gap-3">
              <span className="mr-2 hidden text-small text-ivory/75 sm:inline">{at + 1} of {shots.length}</span>
              <button type="button" className={btn} onClick={() => go(-1)} aria-label="Previous photo">‹</button>
              <button type="button" className={btn} onClick={() => go(1)} aria-label="Next photo">›</button>
              <button type="button" className={btn} onClick={() => box.current!.close()} aria-label="Close">×</button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

/** A set of photos that open in full. The grid itself comes from className, and each photo brings its own place in it. */
export default function Gallery({ shots, className, label }: { shots: Shot[]; className: string; label: string }) {
  const [at, setAt] = useState(-1);
  return (
    <>
      <ul className={className} aria-label={label}>
        {shots.map((s, i) => (
          <li key={s.src} className={s.className} style={s.width ? ({ '--w': s.width } as React.CSSProperties) : undefined}>
            <button type="button" onClick={() => setAt(i)} data-cursor="View" className="group block w-full text-left" aria-label={`Open photo: ${s.title}${s.detail ? `, ${s.detail}` : ''}`}>
              <span className="frame frame-zoom block" data-reveal="photo" style={{ aspectRatio: s.ratio ?? '4/3', '--d': `${(i % 4) * 85}ms` } as React.CSSProperties}>
                <Photo src={s.src} alt={s.alt} sizes={s.sizes ?? '(max-width: 767px) 100vw, 50vw'} position={s.position} />
              </span>
              <span className="mt-3 block leading-snug transition-transform duration-300 ease-calm group-hover:translate-x-1"><span className="font-semibold text-navy [.on-navy_&]:text-ivory group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{s.title}</span>{s.detail && <span className="caption block">{s.detail}</span>}</span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox shots={shots} at={at} set={setAt} />
    </>
  );
}
