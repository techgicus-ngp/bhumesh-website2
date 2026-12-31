import AreaMap from '@/components/maps/AreaMap';
import Gallery from '@/components/media/Gallery';
import Photo from '@/components/media/Photo';
import { Rate } from '@/components/projects/ProjectCard';
import ProjectMap from '@/components/projects/ProjectMap';
import BookLink from '@/components/ui/BookLink';
import ContactLink from '@/components/ui/ContactLink';
import EmiCalculator from '@/components/ui/EmiCalculator';
import VisitForm from '@/components/ui/VisitForm';
import { coverOf, placeLabel, type Project } from '@/data/projects';
import { whatsappLink } from '@/data/site';
import { asset } from '@/lib/asset';
import { Crumbs } from './Page';

const MAHARERA = 'https://maharera.maharashtra.gov.in';

/** Sticky architectural specification & enquiry ledger. */
function Facts({ project: p, title }: { project: Project; title: string }) {
  const chat = whatsappLink(`Hello Bhumesh Realtors, I would like to know more about ${title}.`);
  return (
    <div className="border border-navy/15 bg-beige p-6 sm:p-8">
      <p className="eyebrow">Project Specification</p>
      <div className="mt-3">
        <Rate project={p} className="text-h2" />
      </div>
      <dl className="mt-5">
        <div className="border-t border-navy/20 py-3.5">
          <dt className="text-small text-charcoal/75">{p.rera ? 'MahaRERA Registration' : 'Approval Status'}</dt>
          <dd className="tabular mt-0.5 font-semibold text-navy">{p.rera ?? 'Ask us for approval details'}</dd>
          {p.rera && (
            <dd className="mt-1 text-[0.8125rem] text-charcoal/75">
              Verify at{' '}
              <a className="underline underline-offset-4 hover:text-terracotta-deep" href={MAHARERA} target="_blank" rel="noopener">
                maharera.maharashtra.gov.in
              </a>
            </dd>
          )}
        </div>
        {p.khasra && (
          <div className="border-t border-navy/20 py-3.5">
            <dt className="text-small text-charcoal/75">Khasra No.</dt>
            <dd className="mt-0.5 font-semibold text-navy">{p.khasra}</dd>
          </div>
        )}
        <div className="border-y border-navy/20 py-3.5">
          <dt className="text-small text-charcoal/75">Corridor / Area</dt>
          <dd className="mt-0.5 font-semibold text-navy">{p.area}, Nagpur</dd>
        </div>
      </dl>
      {p.qr && <img src={asset(p.qr)} alt={`MahaRERA QR code for ${p.name}`} width={140} height={140} className="mt-5 border border-navy/15 bg-white p-1" />}
      <div className="mt-6 grid gap-3">
        <BookLink project={p.slug} place={`project ${p.slug}`}>Book a free site visit</BookLink>
        <ContactLink href={chat} event="whatsapp" place={`project ${p.slug}`} className="btn btn-line">
          Ask on WhatsApp
        </ContactLink>
      </div>
    </div>
  );
}

export default function ProjectPage({ project: p }: { project: Project }) {
  const cover = coverOf(p);
  const pics = p.images.filter((i) => i.kind !== 'plan' && i !== cover);
  const title = p.name.includes(p.area) ? p.name : `${p.name}, ${p.area}`;

  return (
    <main id="main" className="pt-[var(--bar)]">
      {cover ? (
        <>
          <header className="wrap pb-10 pt-7 md:pt-10">
            <Crumbs crumbs={[{ label: 'Projects', href: '/projects' }]} here={title} />
            <div className="mt-[clamp(24px,3vw,48px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
              <div>
                <p className="eyebrow">Architectural Dossier · {p.area}</p>
                <h1 className="mt-3 max-w-[15em]" data-arrive="heading">{p.name}</h1>
                <p className="mt-3 text-lead text-charcoal/80">{placeLabel(p)}</p>
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-navy/15 pt-4 text-small lg:border-t-0 lg:pt-0">
                <div>
                  <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-charcoal/70">Khasra</span>
                  <strong className="font-semibold text-navy">{p.khasra ?? 'On request'}</strong>
                </div>
                <div>
                  <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-charcoal/70">Approval</span>
                  <strong className="tabular font-semibold text-navy">{p.rera ?? 'Confirm with office'}</strong>
                </div>
              </div>
            </div>
          </header>

          <figure className="relative">
            <div className="frame h-[68vw] max-h-[76svh] md:h-[44vw]" data-arrive="photo">
              <div data-parallax="4" className="absolute inset-x-0 -top-[4%] h-[108%]">
                <Photo src={cover.src} alt={cover.alt} sizes="100vw" priority position="50% 78%" />
              </div>
            </div>
            <figcaption className="wrap caption mt-3 flex flex-wrap justify-between gap-4">
              <span>Verified site photograph · {title}</span>
              <span>{cover.alt}</span>
            </figcaption>
          </figure>
        </>
      ) : (
        /* Editorial Location & Specification Presentation for developments without site photographs yet */
        <header className="on-navy border-b border-ivory/15">
          <div className="wrap pb-12 pt-7 md:pb-16 md:pt-10">
            <div className="[&_a]:text-ivory/80 [&_li]:text-ivory/65 [&_li[aria-current]]:text-ivory">
              <Crumbs crumbs={[{ label: 'Projects', href: '/projects' }]} here={title} />
            </div>

            <div className="mt-8 grid items-center gap-x-[5vw] gap-y-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="eyebrow">Verified Location Dossier · {p.area}</p>
                <h1 className="mt-3 max-w-[14em]" data-arrive="heading">{p.name}</h1>
                <p className="mt-3 text-lead text-ivory/85">{placeLabel(p)}</p>
                <p className="mt-6 max-w-[38rem] text-ivory/80">{p.summary}</p>
                <p className="mt-5 inline-block border border-gold/40 bg-navy-deep/50 px-3.5 py-2 text-[0.8125rem] text-gold">
                  Site photographs are being updated · Explore verified coordinates & RERA/Khasra specifications below
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden border border-ivory/20 bg-beige p-2">
                  <div className="aspect-[4/3] overflow-hidden">
                    <AreaMap focus={p.area} />
                  </div>
                </div>
                <p className="caption mt-2.5">
                  True-scale corridor pin at {p.area}, Nagpur relative to Wardha Road, Outer Ring Road & MIHAN.
                </p>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main Dossier Body */}
      <div className="wrap grid gap-x-[5vw] gap-y-14 pb-section pt-[clamp(44px,5.5vw,84px)] lg:grid-cols-12">
        <aside className="lg:order-2 lg:col-span-4" aria-label="Rate and approval">
          <div className="lg:sticky lg:top-[calc(var(--bar)+24px)]">
            <Facts project={p} title={title} />
          </div>
        </aside>

        <div className="space-y-[clamp(52px,6vw,96px)] lg:col-span-8">
          <section aria-label="About the project">
            <p className="eyebrow">Project Overview</p>
            <p className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2.25rem)] leading-snug text-navy">{p.summary}</p>
            {p.credit && <p className="mt-5 text-small text-charcoal/80">{p.credit}</p>}
          </section>

          {pics.length > 0 && (
            <section aria-labelledby="pics-title">
              <p className="eyebrow">Site Progress</p>
              <h2 id="pics-title" className="mb-8 mt-2" data-reveal="heading">Site photographs</h2>
              <Gallery
                label={`Photos of ${title}`}
                className="grid gap-x-5 gap-y-9 sm:grid-cols-2"
                shots={pics.map((i) => ({
                  src: i.src,
                  alt: i.alt,
                  title: i.kind === 'view' ? 'Artist’s impression' : i.alt,
                  ratio: '4/3',
                  position: '50% 70%',
                  sizes: '(max-width: 639px) 100vw, 32vw',
                }))}
              />
            </section>
          )}

          {p.features.length > 0 && (
            <section aria-labelledby="amenities-title">
              <p className="eyebrow">Planned Provision</p>
              <h2 id="amenities-title" className="mb-6 mt-2" data-reveal="heading">Amenities & infrastructure</h2>
              <ul className="grid gap-x-10 border-b border-navy/20 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 border-t border-navy/20 py-3.5 text-navy">
                    <span className="h-1.5 w-1.5 flex-none bg-terracotta-deep" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {p.distances && (
            <section aria-labelledby="distances-title">
              <p className="eyebrow">Connectivity</p>
              <h2 id="distances-title" className="mb-6 mt-2" data-reveal="heading">Key distances</h2>
              <ul className="border-b border-navy/20">
                {p.distances.map((d) => (
                  <li key={d.place} className="flex justify-between gap-6 border-t border-navy/20 py-3.5">
                    <span>{d.place}</span>
                    <b className="tabular whitespace-nowrap font-semibold text-navy">{d.value}</b>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="map-title">
            <p className="eyebrow">Geography</p>
            <h2 id="map-title" className="mb-6 mt-2" data-reveal="heading">Location & site pin</h2>
            <ProjectMap project={p} />
          </section>
        </div>
      </div>

      {p.rate !== null && (
        <section aria-labelledby="cost-title" className="bg-beige">
          <div className="wrap py-section">
            <p className="eyebrow">Financial Planning</p>
            <h2 id="cost-title" className="mb-10 mt-2" data-reveal="heading">Plan your plot cost</h2>
            <EmiCalculator id="pd-emi" project={p.slug} />
          </div>
        </section>
      )}

      <section id="visit" aria-labelledby="visit-title" className="wrap grid gap-x-[6vw] gap-y-8 py-section lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Guided Tour</p>
          <h2 id="visit-title" className="mt-2" data-reveal="heading">Book a free site visit</h2>
          <p className="mt-5 max-w-text text-charcoal/80">
            See {p.name} with our Nagpur team before you decide. We will call you to confirm the visit and share layout paperwork on site.
          </p>
        </div>
        <div className="border border-navy/15 bg-beige/45 p-5 sm:p-8 lg:col-span-7">
          <VisitForm project={p.slug} />
        </div>
      </section>
    </main>
  );
}
