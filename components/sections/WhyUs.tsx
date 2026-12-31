import Link from 'next/link';
import Photo from '@/components/media/Photo';
import BookLink from '@/components/ui/BookLink';
import { reasons, story } from '@/data/copy';
import { photo } from '@/data/people';

/** One wide photo of the people behind the company, then five plain reasons. */
export default function WhyUs() {
  const p = photo('team-on-stage');
  return (
    <section id="why-us" aria-labelledby="why-title" className="pb-section">
      {p && (
        <figure>
          <div className="frame h-[64vw] max-h-[74svh] bg-navy md:h-[42vw]" data-reveal="photo" data-from="left"><div data-parallax="4" className="h-[108%]"><Photo src={`/people/${p.file}.webp`} alt={p.alt} sizes="100vw" position="50% 62%" /></div></div>
          <figcaption className="wrap caption mt-3">{p.title}. {p.detail}.</figcaption>
        </figure>
      )}
      <div className="wrap mt-[clamp(36px,4.4vw,68px)] grid gap-x-[5vw] gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4"><h2 id="why-title" data-reveal="heading">Why families choose us.</h2><p className="mt-5 max-w-[26rem]">{story.today}</p><div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4"><BookLink place="why us">Book a site visit</BookLink><Link href="/about" className="link">About the company</Link></div></div>
        <dl className="lg:col-span-8">
          {reasons.map((r) => <div key={r.name} className="grid gap-x-8 gap-y-1 border-t border-navy/20 py-6 last:border-b md:grid-cols-[2fr_3fr] md:items-baseline"><dt className="font-display text-h3 text-navy">{r.name}</dt><dd>{r.text}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
