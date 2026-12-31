import Link from 'next/link';
import Photo from '@/components/media/Photo';
import BookLink from '@/components/ui/BookLink';
import { coverOf, projects, reraLabel } from '@/data/projects';
import EmpireShowcase from './EmpireShowcase';

export default function Empire() {
  const p = projects.find((x) => x.slug === 'shree-ram-empire-dabha');
  if (!p?.published) return null;
  const cover = coverOf(p);

  return (
    <section id="shree-ram-empire" aria-labelledby="empire-title" className="on-navy relative overflow-hidden bg-navy-deep">
      {cover && (
        <div className="frame h-[66svh]">
          <div data-parallax="6" className="absolute inset-x-0 -top-[6%] h-[112%]">
            <Photo src={cover.src} alt={cover.alt} sizes="100vw" />
          </div>
        </div>
      )}

      <div className="wrap py-section">
        {/* Asymmetric Architectural Monograph Header */}
        <div className="grid items-end gap-x-[5vw] gap-y-8 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Flagship Township · Dabha, Nagpur</p>
            <h2 id="empire-title" className="mt-3 !text-[clamp(2.5rem,5vw,4.75rem)] !leading-[1.04]" data-reveal="heading">
              40 acres. One address.
            </h2>
            <p className="mt-5 max-w-[38rem] text-lead text-ivory/80">
              Shree Ram Empire brings gated township planning to Dabha — beside DPS School, anchored by 6 acres of open green &amp; amenity grounds and 3 km of wide internal roads.
            </p>
          </div>

          {/* Sculptural Stat Triptych */}
          <dl className="grid grid-cols-3 border-t border-ivory/20 pt-6 lg:col-span-5">
            <div className="pr-4">
              <dt className="text-[0.72rem] uppercase tracking-[0.14em] text-ivory/65">Township</dt>
              <dd className="tabular mt-1 font-display text-[clamp(2rem,3.4vw,3.15rem)] leading-none text-ivory">40 <span className="font-sans text-small text-gold">Acres</span></dd>
            </div>
            <div className="border-l border-ivory/20 px-4">
              <dt className="text-[0.72rem] uppercase tracking-[0.14em] text-ivory/65">Open Core</dt>
              <dd className="tabular mt-1 font-display text-[clamp(2rem,3.4vw,3.15rem)] leading-none text-gold">6 <span className="font-sans text-small text-ivory/75">Acres</span></dd>
            </div>
            <div className="border-l border-ivory/20 pl-4">
              <dt className="text-[0.72rem] uppercase tracking-[0.14em] text-ivory/65">Roads</dt>
              <dd className="tabular mt-1 font-display text-[clamp(2rem,3.4vw,3.15rem)] leading-none text-ivory">3 <span className="font-sans text-small text-gold">km</span></dd>
            </div>
          </dl>
        </div>

        {/* Interactive Architectural Blueprint & Amenity Showcase */}
        <EmpireShowcase />

        {/* Statutory Specification Ribbon + Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-y border-ivory/20 py-7">
          <dl className="flex flex-wrap gap-x-12 gap-y-4">
            {p.rate !== null && (
              <div>
                <dt className="text-[0.72rem] uppercase tracking-[0.14em] text-ivory/65">Rate per sq ft</dt>
                <dd className="tabular mt-1 font-display text-h3 text-ivory">₹{p.rate.toLocaleString('en-IN')}</dd>
              </div>
            )}
            <div>
              <dt className="text-[0.72rem] uppercase tracking-[0.14em] text-ivory/65">{p.rera ? 'MahaRERA Registration' : 'Approval'}</dt>
              <dd className="tabular mt-1 font-display text-h3 text-ivory">{p.rera ?? reraLabel(p)}</dd>
            </div>
            {p.khasra && (
              <div>
                <dt className="text-[0.72rem] uppercase tracking-[0.14em] text-ivory/65">Khasra No.</dt>
                <dd className="mt-1 font-display text-h3 text-ivory">{p.khasra}</dd>
              </div>
            )}
          </dl>

          <div className="flex flex-wrap gap-3">
            <BookLink project={p.slug} place="shree ram empire" className="btn btn-light">Book a site visit</BookLink>
            <Link className="btn btn-ghost" href={`/projects/${p.slug}`}>Explore full dossier</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
