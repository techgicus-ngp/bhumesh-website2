'use client';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { plotLayers, type PlotLayer } from '@/data/copy';
import { asset } from '@/lib/asset';
import { canRun3D, isPhone } from '@/lib/device';
import { anchors } from './store';

const PlotScene = dynamic(() => import('./PlotScene'), { ssr: false });
const LABELS = plotLayers.filter((l) => l.key !== 'home' && l.key !== 'all');

/** Lets the scene move an HTML label or its line. */
const label = (key: string) => (el: HTMLElement | null) => { if (el) anchors.set(key, { ...anchors.get(key), el }); else anchors.delete(key); };
const line = (key: string) => (el: SVGLineElement | null) => { const a = anchors.get(key); if (a) a.line = el; else if (el) anchors.set(key, { el: null as unknown as HTMLElement, line: el }); };

/**
 * Interactive 3D Plot Anatomy: what is under and around a typical plotted development.
 * Computers load the 3D scene when the section approaches the viewport; phones load it on tap to save data.
 */
export default function PlotExperience() {
  const root = useRef<HTMLElement>(null);
  const [layer, setLayer] = useState<PlotLayer>('home');
  const [mode, setMode] = useState<'picture' | 'loading' | 'live' | 'none'>('picture');
  const [phone, setPhone] = useState(false);
  const onReady = useCallback(() => setMode('live'), []);
  const onFail = useCallback(() => setMode('none'), []);

  useEffect(() => {
    if (!canRun3D()) { setMode('none'); return; }
    const small = isPhone();
    setPhone(small);
    if (small) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          setMode((m) => (m === 'picture' ? 'loading' : m));
        }
      },
      { rootMargin: '300px' },
    );
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  const start = () => setMode((m) => (m === 'picture' ? 'loading' : m));
  const pick = (key: PlotLayer) => { setLayer(key); start(); };
  const dusk = layer === 'power' && mode === 'live';
  const none = mode === 'none';
  const now = plotLayers.find((l) => l.key === layer)!;

  return (
    <section
      ref={root}
      id="under-your-plot"
      aria-labelledby="plot-title"
      data-dusk={dusk || undefined}
      className="group/plot relative overflow-hidden bg-beige text-charcoal transition-colors duration-1000 data-[dusk]:bg-navy data-[dusk]:text-ivory/85"
    >
      <div className="wrap relative !px-0 lg:min-h-[min(92svh,840px)] lg:!px-gutter">
        <div className="relative z-10 px-gutter pt-section lg:w-[34%] lg:px-0 lg:pb-12 lg:pt-20">
          <p className="eyebrow">Conceptual Architectural Visualization</p>
          <h2 id="plot-title" className="mt-3 max-w-[9em] transition-colors duration-1000 group-data-[dusk]/plot:text-ivory" data-reveal="heading">
            See what is under your plot.
          </h2>
          {/* Wide screens: a list whose chosen line opens. Without 3D every line is open. */}
          <ul className="mt-8 hidden border-b border-navy/20 group-data-[dusk]/plot:border-ivory/25 lg:block">
            {plotLayers.map((l) => (
              <li key={l.key} data-open={none || layer === l.key || undefined} className="border-t border-navy/20 group-data-[dusk]/plot:border-ivory/25">
                <button
                  type="button"
                  aria-pressed={layer === l.key}
                  onClick={() => pick(l.key)}
                  disabled={none}
                  className="flex min-h-[48px] w-full items-center gap-4 text-left font-semibold text-navy transition-colors duration-300 group-data-[dusk]/plot:text-ivory [&:not(:disabled)]:hover:text-terracotta-deep group-data-[dusk]/plot:[&:not(:disabled)]:hover:text-gold"
                >
                  <span aria-hidden="true" className={`h-2.5 w-2.5 flex-none border transition-colors duration-300 ${layer === l.key && !none ? 'border-terracotta bg-terracotta' : 'border-current'}`} />
                  {l.name}
                </button>
                <div className="fold"><div><p className="max-w-[34ch] pb-4 pl-[26px] text-small">{l.text}</p></div></div>
              </li>
            ))}
          </ul>
          <p className="mt-4 hidden max-w-[40ch] text-small opacity-85 lg:block">
            Typical layout infrastructure model. Each project page lists its own specifications and layout plan.
          </p>
        </div>

        <div className="relative h-[104vw] max-h-[78svh] lg:absolute lg:inset-y-0 lg:left-1/2 lg:h-auto lg:max-h-none lg:w-screen lg:-translate-x-1/2">
          {mode !== 'live' && (
            <img
              src={asset('/plot/still.webp')}
              width={1400}
              height={1120}
              loading="lazy"
              alt="Conceptual 3D model of a plot with a white home, a garden, a boundary wall and two concrete roads."
              className="absolute inset-0 h-full w-full object-contain lg:left-[34%] lg:w-[66%]"
            />
          )}
          {(mode === 'loading' || mode === 'live') && (
            <div className={`absolute inset-0 transition-opacity duration-700 ${mode === 'live' ? 'opacity-100' : 'opacity-0'}`}>
              <PlotScene layer={layer} phone={phone} onReady={onReady} onFail={onFail} />
            </div>
          )}
          {mode === 'live' && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden text-navy" aria-hidden="true">
              <svg className="absolute inset-0 h-full w-full">
                {LABELS.map((l) => <line key={l.key} ref={line(l.key)} stroke="currentColor" strokeWidth="1" style={{ opacity: 0 }} />)}
              </svg>
              {LABELS.map((l) => <span key={l.key} ref={label(l.key)} className="absolute left-0 top-0 whitespace-nowrap text-small font-semibold opacity-0">{l.name}</span>)}
              {[['dim40', '40 ft'], ['dim30', '30 ft']].map(([k, t]) => (
                <span key={k} ref={label(k)} className="absolute left-0 top-0 whitespace-nowrap bg-navy px-2.5 py-1 font-display text-[1.125rem] leading-none text-ivory opacity-0">{t}</span>
              ))}
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-gutter pb-3 text-small lg:left-[40%] lg:pb-8">
            <span>Conceptual 3D illustration</span>
            {mode === 'live' ? (
              <span>Drag to turn</span>
            ) : phone && mode === 'picture' ? (
              <button type="button" onClick={start} className="btn btn-light pointer-events-auto !min-h-[46px] !px-5">
                Open the 3D plot
              </button>
            ) : mode === 'loading' ? (
              <span role="status">Opening the 3D plot</span>
            ) : null}
          </div>
        </div>

        {/* Phones and tablets: a row to swipe, with the text of the chosen layer under it. */}
        <div className="px-gutter pb-section pt-3 lg:hidden">
          <ul className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-3 [scrollbar-width:none]">
            {plotLayers.map((l) => (
              <li key={l.key} className="flex-none">
                <button
                  type="button"
                  aria-pressed={layer === l.key}
                  onClick={(e) => {
                    pick(l.key);
                    e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                  }}
                  className="min-h-[44px] whitespace-nowrap rounded border border-current px-4 font-semibold text-navy transition-colors duration-300 aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-ivory group-data-[dusk]/plot:text-ivory group-data-[dusk]/plot:aria-pressed:border-ivory group-data-[dusk]/plot:aria-pressed:bg-ivory group-data-[dusk]/plot:aria-pressed:text-navy"
                >
                  {l.name}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-2 min-h-[3.4em] text-lead" aria-live="polite">{now.text}</p>
          <p className="mt-3 text-small opacity-85">Typical layout infrastructure model. Each project page lists its own specifications.</p>
        </div>
      </div>
    </section>
  );
}
