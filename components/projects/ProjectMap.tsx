'use client';
import { useState } from 'react';
import AreaMap from '@/components/maps/AreaMap';
import ContactLink from '@/components/ui/ContactLink';
import { areas } from '@/data/places';
import type { Project } from '@/data/projects';

/** Where the project is: its area on the drawn map, the live Google map on request, and the link to the exact site. */
export default function ProjectMap({ project: p }: { project: Project }) {
  const [live, setLive] = useState(false), at = areas.find((a) => a.name === p.area);
  if (!at) return null;
  return (
    <div>
      <div className="relative aspect-square overflow-hidden bg-beige md:aspect-[16/10]">
        <AreaMap focus={p.area} />
        {live && <iframe title={`Google map of ${p.area}, Nagpur`} className="absolute inset-0 h-full w-full border-0 bg-mist" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${at.lat},${at.lon}(${encodeURIComponent(`${p.area}, Nagpur`)})&z=13&output=embed`} />}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
        <p className="caption mr-auto max-w-[46ch]">The pin stands at the area. Roads are simplified.</p>
        <button type="button" className="link" onClick={() => setLive((v) => !v)}>{live ? 'Back to the area map' : 'See the area on Google Maps'}</button>
        {p.map && <ContactLink href={p.map} event="map" place={p.slug} className="btn btn-line !min-h-[46px] !px-5">Exact site on Google Maps</ContactLink>}
      </div>
    </div>
  );
}
