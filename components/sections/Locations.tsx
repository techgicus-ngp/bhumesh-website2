'use client';
import Link from 'next/link';
import { useState } from 'react';
import AreaMap from '@/components/maps/AreaMap';
import BookLink from '@/components/ui/BookLink';
import ContactLink from '@/components/ui/ContactLink';
import { areas } from '@/data/places';
import { liveProjects, rateLabel, reraLabel } from '@/data/projects';

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

/**
 * True-scale Nagpur atlas. Choosing a corridor moves the focus there and displays its projects.
 * Google Maps loads strictly on request.
 */
export default function Locations() {
  const [open, setOpen] = useState<string | null>(null);
  const [live, setLive] = useState(false);
  const area = areas.find((a) => a.name === open);
  const pick = (name: string) => { setOpen((o) => (o === name ? null : name)); setLive(false); };

  return (
    <section id="locations" aria-labelledby="locations-title" className="bg-beige">
      <div className="mx-auto grid max-w-[2000px] lg:grid-cols-2">
        <div className="px-gutter py-section lg:pl-[max(var(--gutter),calc((100vw-1600px)/2+var(--gutter)))] lg:pr-[4vw]">
          <p className="eyebrow">Nagpur Growth Corridors</p>
          <h2 id="locations-title" className="mt-3 max-w-[11em]" data-reveal="heading">
            {WORDS[areas.length] ?? areas.length} areas around Nagpur.
          </h2>
          <p className="mt-5 max-w-text text-charcoal/80">
            Select a corridor to inspect active developments, verified per-sq-ft rates, and exact Google Maps coordinates.
          </p>

          <ul className="mt-9 border-b border-navy/20">
            {areas.map((a) => {
              const list = liveProjects.filter((p) => p.area === a.name), on = open === a.name;
              return (
                <li key={a.name} className="border-t border-navy/20" data-open={on || undefined}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`area-${a.name.replace(/\s/g, '-')}`}
                      onClick={() => pick(a.name)}
                      className="group flex min-h-[64px] w-full items-center justify-between gap-4 text-left transition-colors hover:text-terracotta-deep"
                    >
                      <span>{a.name}</span>
                      <span className="font-sans text-small font-medium text-charcoal/75">
                        {list.length === 1 ? '1 project' : `${list.length} projects`}
                      </span>
                    </button>
                  </h3>
                  <div id={`area-${a.name.replace(/\s/g, '-')}`} className="fold">
                    <div>
                      <ul className="space-y-5 pb-6">
                        {list.map((p) => (
                          <li key={p.slug} className="grid gap-x-8 gap-y-1 border-l-2 border-terracotta-deep/40 pl-4 sm:grid-cols-[1fr_auto]">
                            <Link href={`/projects/${p.slug}`} className="font-semibold text-navy underline decoration-1 underline-offset-4">
                              {p.name}
                            </Link>
                            <span className="tabular font-semibold text-navy">{rateLabel(p)}</span>
                            <span className="text-small text-charcoal/75">{reraLabel(p)}</span>
                            {p.map && (
                              <ContactLink href={p.map} event="map" place={p.slug} className="text-small underline decoration-1 underline-offset-4 sm:text-right">
                                Exact site on Google Maps
                              </ContactLink>
                            )}
                          </li>
                        ))}
                      </ul>
                      <div className="pb-7">
                        <BookLink project={list[0]?.slug} place={`map ${a.name}`} className="btn btn-main">
                          Book a visit to {a.name}
                        </BookLink>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative">
          <div className="relative h-[112vw] overflow-hidden max-h-[760px] border-navy/10 lg:sticky lg:top-[var(--bar)] lg:h-[calc(100svh-var(--bar))] lg:max-h-none lg:border-l">
            <AreaMap focus={open} onPick={pick} />
            {live && area && (
              <iframe
                key={area.name}
                title={`Google map of ${area.name}, Nagpur`}
                className="absolute inset-0 h-full w-full border-0 bg-mist"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${area.lat},${area.lon}(${encodeURIComponent(`${area.name}, Nagpur`)})&z=13&output=embed`}
              />
            )}
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 md:p-6">
              {live ? (
                <span />
              ) : (
                <p className="caption max-w-[28ch] border border-navy/10 bg-ivory/90 px-3 py-1.5 backdrop-blur-sm">
                  Pins mark true geographic coordinates. Corridor roads are simplified.
                </p>
              )}
              {area && (
                <button
                  type="button"
                  className="btn btn-light !min-h-[44px] !px-5 shadow-[0_0_0_1px_rgba(14,34,54,.2)]"
                  onClick={() => setLive((v) => !v)}
                >
                  {live ? 'Back to corridor atlas' : `Open ${area.name} in Google Maps`}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
