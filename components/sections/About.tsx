import Link from 'next/link';
import Photo from '@/components/media/Photo';
import CountUp from '@/components/motion/CountUp';
import { reasons, story, values } from '@/data/copy';
import { photo } from '@/data/people';
import { areas } from '@/data/places';
import { site } from '@/data/site';

const stats = [
  { value: site.plotsSold, label: 'Residential plots delivered across Nagpur' },
  { value: String(site.since), label: 'Serving Nagpur families and investors since', from: 1998 },
  { value: site.loanUpTo, label: 'Bank loan assistance with leading lenders', before: 'Up to' },
  { value: String(areas.length), label: 'Established Nagpur residential corridors' },
];

/** Opening manifesto: verified figures ledger, human leadership portrait, and core values. */
export default function About() {
  const p = photo('naredco-event');
  return (
    <section id="about" aria-labelledby="about-title" className="bg-ivory">
      {/* Verified Figures Ledger */}
      <div id="numbers" className="border-b border-navy/15">
        <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, idx) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end py-8 sm:py-10 ${
                idx > 0 ? 'border-l border-navy/15 pl-5 sm:pl-7' : ''
              } pr-4`}
            >
              <dt className="mt-2 max-w-[24ch] text-small leading-snug text-charcoal/80">{s.label}</dt>
              <dd className="tabular font-display text-[clamp(2.35rem,4.6vw,4.35rem)] leading-none tracking-[-0.02em] text-navy">
                {s.before && <span className="mr-1.5 font-sans text-small font-semibold uppercase tracking-[0.1em] text-terracotta-deep">{s.before}</span>}
                <CountUp value={s.value} from={s.from} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Asymmetric Editorial Split: Leadership & Philosophy */}
      <div className="wrap grid items-start gap-x-[6vw] gap-y-12 py-section lg:grid-cols-12">
        {p && (
          <figure className="lg:sticky lg:top-[calc(var(--bar)+32px)] lg:col-span-5">
            <div className="frame frame-zoom aspect-[4/4.6]" data-reveal="photo">
              <div data-parallax="4" className="absolute inset-x-0 -top-[4%] h-[108%]">
                <Photo src={`/people/${p.file}.webp`} alt={p.alt} sizes="(max-width: 1023px) 100vw, 42vw" position="52% 28%" />
              </div>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-navy/15 pt-3 text-small text-charcoal/75">
              <span>{p.title}</span>
              <span className="text-[0.75rem] uppercase tracking-[0.12em] text-terracotta-deep">Nagpur · Since 2018</span>
            </figcaption>
          </figure>
        )}

        <div className={p ? 'lg:col-span-7' : 'lg:col-span-10'}>
          <p className="eyebrow">A Tradition of Trust</p>
          <h2 id="about-title" className="mt-3 max-w-[14em]" data-reveal="heading">
            More Than Property. A Relationship Built on Trust.
          </h2>
          <div className="mt-7 max-w-[40rem] space-y-5" data-reveal="fade">
            <p className="text-lead text-navy">{story.start}</p>
            <p className="text-charcoal/85">{story.today} {story.range}</p>
          </div>

          {/* Four Architectural Values */}
          <dl className="mt-10 grid gap-x-10 border-b border-navy/15 sm:grid-cols-2" data-reveal="fade">
            {values.map((v) => (
              <div key={v.name} className="border-t border-navy/15 py-5">
                <dt className="font-display text-h3 text-navy">{v.name}</dt>
                <dd className="mt-1.5 text-small leading-relaxed text-charcoal/80">{v.text}</dd>
              </div>
            ))}
          </dl>

          {/* Five Practical Buyer Assurances */}
          <div className="mt-10">
            <p className="mb-4 text-[0.75rem] font-semibold uppercase tracking-[0.15em] text-terracotta-deep">
              Why Nagpur families choose us
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {reasons.map((r) => (
                <li key={r.name} className="flex items-start gap-3 text-small">
                  <span className="mt-2 h-1.5 w-1.5 flex-none bg-terracotta-deep" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-navy">{r.name}:</strong>{' '}
                    <span className="text-charcoal/80">{r.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link href="/about" className="link">About the company</Link>
            <Link href="/founder" className="link">Meet the founder</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
