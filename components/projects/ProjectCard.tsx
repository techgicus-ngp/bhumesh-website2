import Link from 'next/link';
import AreaMap from '@/components/maps/AreaMap';
import Photo from '@/components/media/Photo';
import BookLink from '@/components/ui/BookLink';
import { coverOf, placeLabel, rateLabel, reraLabel, type Project } from '@/data/projects';

/** The rate, set large, with its unit beside it. */
export function Rate({ project: p, className = '' }: { project: Project; className?: string }) {
  if (p.rate === null) return <span className={`font-display text-navy ${className}`}>{rateLabel(p)}</span>;
  return (
    <span className={`tabular whitespace-nowrap font-display text-navy ${className}`}>
      ₹{p.rate.toLocaleString('en-IN')}{' '}
      <span className="font-sans text-small font-normal tracking-normal text-charcoal/75">per sq ft</span>
    </span>
  );
}

/** A project with verified site photography, framed as an architectural plate. */
export function PhotoCard({ project: p }: { project: Project }) {
  const pic = coverOf(p)!;
  return (
    <article className="flex h-full flex-col border-b border-navy/15 pb-8">
      <Link href={`/projects/${p.slug}`} data-cursor="View project" className="relative block" tabIndex={-1} aria-hidden="true">
        <span className="frame frame-zoom block aspect-[16/10] lg:aspect-auto lg:h-[clamp(360px,35vw,560px)]" data-reveal="photo">
          <span data-parallax="4" className="absolute inset-x-0 -top-[4%] h-[108%]">
            <Photo src={pic.src} alt="" sizes="(max-width: 1023px) 100vw, 58vw" position="50% 72%" />
          </span>
        </span>
        <span className="absolute left-4 top-4 z-10 bg-navy/90 px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ivory">
          Site Photograph
        </span>
      </Link>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        <div>
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-terracotta-deep">{placeLabel(p)}</p>
          <h3 className="mt-1">
            <Link href={`/projects/${p.slug}`} className="underline-offset-[6px] hover:underline hover:decoration-1">
              {p.name}
            </Link>
          </h3>
        </div>
        <Rate project={p} className="text-h3" />
      </div>

      <p className="mt-3 max-w-[44rem] text-small text-charcoal/80">{p.summary}</p>
      {p.features.length > 0 && (
        <p className="mt-2 text-[0.8125rem] text-charcoal/70">
          {p.features.slice(0, 4).join(' · ')}{p.features.length > 4 && ` · +${p.features.length - 4} more`}
        </p>
      )}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-6">
        <p className="text-small font-medium text-navy">{reraLabel(p)}</p>
        <div className="flex flex-wrap items-center gap-5">
          <BookLink project={p.slug} place={`card ${p.slug}`} className="link">Book a visit</BookLink>
          <Link href={`/projects/${p.slug}`} className="btn btn-line !min-h-[44px] !px-5">View dossier</Link>
        </div>
      </div>
    </article>
  );
}

/** A project without photographs yet: presented as an editorial architectural location & specification dossier. */
export function RegisterRow({ project: p }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col justify-between border border-navy/15 bg-beige/45 p-5 transition-colors duration-300 hover:bg-beige sm:p-6">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-terracotta-deep">
              {placeLabel(p)}
            </p>
            <h3 className="mt-1">
              <Link href={`/projects/${p.slug}`} className="underline-offset-[6px] hover:underline hover:decoration-1">
                {p.name}
              </Link>
            </h3>
          </div>
          <Link
            href={`/projects/${p.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className="h-16 w-16 shrink-0 overflow-hidden border border-navy/15 bg-ivory"
          >
            <AreaMap mini focus={p.area} />
          </Link>
        </div>

        <p className="mt-3 text-small text-charcoal/80">{p.summary}</p>
      </div>

      <div className="mt-5 border-t border-navy/15 pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <Rate project={p} className="text-h3" />
          <span className="text-[0.8125rem] font-medium text-charcoal/80">
            {p.khasra ? `Kh. No. ${p.khasra} · ` : ''}{reraLabel(p)}
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-5">
          <Link href={`/projects/${p.slug}`} className="btn btn-line !min-h-[42px] !px-4 text-small">
            Location dossier
          </Link>
          <BookLink project={p.slug} place={`card ${p.slug}`} className="link text-small">
            Book a visit
          </BookLink>
        </div>
      </div>
    </article>
  );
}
