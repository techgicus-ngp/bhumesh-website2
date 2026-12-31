'use client';
import { useMemo, useState } from 'react';
import { liveProjects } from '@/data/projects';
import { emi, interest, rupees } from '@/lib/emi';

const priced = liveProjects.filter((p) => p.rate !== null);

/** Plot cost and EMI. No interest rate is suggested: the visitor enters the one their bank gives them. */
export default function EmiCalculator({ id, project }: { id: string; project?: string }) {
  const [slug, setSlug] = useState(project && priced.some((p) => p.slug === project) ? project : priced[0].slug);
  const [area, setArea] = useState('1500'), [share, setShare] = useState(60), [rate, setRate] = useState(''), [years, setYears] = useState('15');
  const p = priced.find((x) => x.slug === slug)!;
  const a = Math.min(20000, Math.max(0, Number(area) || 0)), y = Number(years), i = Number(rate);
  const rateOk = rate !== '' && i >= 0 && i <= 30, yearsOk = years !== '' && y >= 1 && y <= 30;
  // Says exactly which box still needs a value.
  const ask = a <= 0 ? 'Enter the plot area' : rate === '' ? 'Enter your bank’s interest rate' : !rateOk ? 'Enter a rate from 0 to 30%' : !yearsOk ? 'Enter 1 to 30 years' : '';
  /** Leaving a box brings a value that is too small or too large back into range. */
  const fit = (v: string, min: number, max: number, set: (x: string) => void) => { if (v !== '' && (Number(v) < min || Number(v) > max)) set(String(Math.min(max, Math.max(min, Number(v))))); };
  const r = useMemo(() => { const cost = a * p.rate!, loan = (cost * share) / 100; return { cost, loan, own: cost - loan, monthly: ask ? null : emi(loan, i, y) }; }, [a, p, share, i, y, ask]);
  const extra = r.monthly === null ? null : interest(r.loan, i, y);

  const fill = (v: number, min: number, max: number) => ({ '--p': `${((Math.min(max, Math.max(min, v)) - min) / (max - min)) * 100}%` }) as React.CSSProperties;

  return (
    <div className="emi grid bg-ivory shadow-[0_0_0_1px_rgba(16,38,59,.14)] lg:grid-cols-[1.15fr_1fr]">
      <div className="space-y-6 p-5 sm:p-8 xl:p-12">
        <label htmlFor={`${id}-project`} className="field"><span>Project</span>
          <select id={`${id}-project`} className="control text-[0.9375rem]" value={slug} onChange={(e) => setSlug(e.target.value)}>{priced.map((x) => <option key={x.slug} value={x.slug}>{x.name}, {x.area} (₹{x.rate!.toLocaleString('en-IN')})</option>)}</select>
        </label>
        <div>
          <label htmlFor={`${id}-area`} className="field"><span>Plot area in sq ft</span></label>
          <div className="flex items-center gap-5">
            <input id={`${id}-area`} className="control !w-32 flex-none" type="number" inputMode="numeric" min={100} max={20000} step={50} value={area} onChange={(e) => setArea(e.target.value)} onBlur={() => fit(area, 100, 20000, setArea)} />
            <input className="slider" type="range" min={500} max={5000} step={50} value={Math.min(5000, Math.max(500, a))} style={fill(a, 500, 5000)} onChange={(e) => setArea(e.target.value)} aria-label="Plot area slider" />
          </div>
        </div>
        <label htmlFor={`${id}-share`} className="field"><span>Loan share <b className="font-display text-h3 font-normal">{share}%</b></span>
          <input id={`${id}-share`} className="slider" type="range" min={0} max={90} step={5} value={share} style={fill(share, 0, 90)} onChange={(e) => setShare(Number(e.target.value))} />
        </label>
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <label htmlFor={`${id}-rate`} className="field"><span>Interest, % a year</span><input id={`${id}-rate`} className="control" type="number" inputMode="decimal" min={0} max={30} step={0.05} value={rate} placeholder="Bank rate %" onChange={(e) => setRate(e.target.value)} onBlur={() => fit(rate, 0, 30, setRate)} /></label>
          <label htmlFor={`${id}-years`} className="field"><span>Years</span><input id={`${id}-years`} className="control" type="number" inputMode="numeric" min={1} max={30} value={years} onChange={(e) => setYears(e.target.value)} onBlur={() => fit(years, 1, 30, setYears)} /></label>
        </div>
      </div>

      <div className="on-navy flex flex-col p-5 sm:p-8 xl:p-12">
        <div aria-live="polite" className="flex-1">
          <dl>
            <div className="border-b border-ivory/20 pb-7"><dt>Monthly EMI</dt><dd className={`mt-1 font-display text-ivory ${r.monthly === null ? 'text-h3' : 'text-[clamp(2.5rem,4.4vw,4.25rem)] leading-tight tracking-[-0.015em]'}`}>{r.monthly === null ? ask : rupees(r.monthly)}</dd></div>
            <div className="flex justify-between gap-4 py-5"><dt>Plot cost</dt><dd className="font-semibold text-ivory">{rupees(r.cost)}</dd></div>
          </dl>
          <div aria-hidden="true" className="flex h-3 gap-[3px]"><span className="bg-gold transition-[flex-grow] duration-300 ease-calm" style={{ flexGrow: 100 - share, flexBasis: 0 }} /><span className="bg-ivory transition-[flex-grow] duration-300 ease-calm" style={{ flexGrow: share, flexBasis: 0 }} /></div>
          <dl className="mt-4 grid grid-cols-2 gap-4">
            <div><dt className="flex items-center gap-2 text-small"><i aria-hidden="true" className="h-2.5 w-2.5 bg-gold" />Your own amount</dt><dd className="mt-0.5 font-semibold text-ivory">{rupees(r.own)}</dd></div>
            <div><dt className="flex items-center gap-2 text-small"><i aria-hidden="true" className="h-2.5 w-2.5 bg-ivory" />Loan amount</dt><dd className="mt-0.5 font-semibold text-ivory">{rupees(r.loan)}</dd></div>
          </dl>
          {extra !== null && (
            <dl className="mt-5 flex flex-wrap justify-between gap-x-8 gap-y-4 border-t border-ivory/20 pt-5">
              <div><dt className="text-small">Interest over {y} {y === 1 ? 'year' : 'years'}</dt><dd className="mt-0.5 font-semibold text-ivory">{rupees(extra)}</dd></div>
              <div><dt className="text-small">Paid to the bank in all</dt><dd className="mt-0.5 font-semibold text-ivory">{rupees(r.loan + extra)}</dd></div>
            </dl>
          )}
        </div>
        <p className="mt-8 text-small text-ivory/75">For planning only. The bank decides the final loan amount and interest rate. Registration, stamp duty and taxes are extra.</p>
      </div>
    </div>
  );
}
