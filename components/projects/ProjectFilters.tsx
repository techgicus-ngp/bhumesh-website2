'use client';
import { useMemo, useState } from 'react';
import { liveProjects, type Project } from '@/data/projects';

const prices = [
  { key: 'any', label: 'Any price', test: () => true },
  { key: 'low', label: 'Up to ₹2,500', test: (r: number | null) => r !== null && r <= 2500 },
  { key: 'mid', label: '₹2,501 to ₹3,500', test: (r: number | null) => r !== null && r > 2500 && r <= 3500 },
  { key: 'high', label: 'Above ₹3,500', test: (r: number | null) => r !== null && r > 3500 },
];
export type Filter = { area: string; price: string; rera: boolean };

export function useProjectFilter() {
  const [filter, setFilter] = useState<Filter>({ area: 'all', price: 'any', rera: false });
  const list = useMemo(() => liveProjects.filter((p: Project) =>
    (filter.area === 'all' || p.area === filter.area) && prices.find((x) => x.key === filter.price)!.test(p.rate) && (!filter.rera || !!p.rera)), [filter]);
  return { filter, setFilter, list };
}

export default function ProjectFilters({ filter, setFilter, count, id }: { filter: Filter; setFilter: (f: Filter) => void; count: number; id: string }) {
  const areas = Array.from(new Set(liveProjects.map((p) => p.area)));
  return (
    <div className="grid grid-cols-2 items-end gap-x-4 gap-y-4 md:flex md:flex-wrap md:gap-x-5" role="group" aria-label="Filter projects">
      <label htmlFor={`${id}-area`} className="field md:w-56"><span>Area</span>
        <select id={`${id}-area`} className="control" value={filter.area} onChange={(e) => setFilter({ ...filter, area: e.target.value })}>
          <option value="all">All areas</option>
          {areas.map((a) => <option key={a}>{a}</option>)}
        </select>
      </label>
      <label htmlFor={`${id}-price`} className="field md:w-56"><span>Rate per sq ft</span>
        <select id={`${id}-price`} className="control" value={filter.price} onChange={(e) => setFilter({ ...filter, price: e.target.value })}>
          {prices.map((p) => <option key={p.key} value={p.key}>{p.label}</option>)}
        </select>
      </label>
      <label htmlFor={`${id}-rera`} className="tick !text-[1rem] md:h-[52px] md:items-center md:pl-2"><input id={`${id}-rera`} type="checkbox" className="!mt-0" checked={filter.rera} onChange={(e) => setFilter({ ...filter, rera: e.target.checked })} /><span>RERA registered</span></label>
      <p aria-live="polite" className="text-right md:ml-auto md:h-[52px] md:content-center">{count === 1 ? '1 project' : `${count} projects`}</p>
    </div>
  );
}
export function NoMatch({ onClear }: { onClear: () => void }) {
  return <div className="flex flex-wrap items-center gap-6 border-y border-navy/20 py-12"><p className="text-lead text-navy">No project matches these filters.</p><button type="button" className="btn btn-line" onClick={onClear}>Show all projects</button></div>;
}
