import Link from 'next/link';
import Photo from '@/components/media/Photo';
import { reasons, story, values } from '@/data/copy';
import { photo } from '@/data/people';
import Invite from './Invite';
import Page from './Page';

export default function AboutPage() {
  const team = photo('team-on-stage');
  return (
    <Page title="Not just agents. Your real estate advisors." here="About">
      {team && (
        <figure>
          <div className="frame h-[62vw] max-h-[80svh] md:h-[44vw]" data-arrive="photo">
            <div data-parallax="4" className="absolute inset-x-0 -top-[4%] h-[108%]">
              <Photo src={`/people/${team.file}.webp`} alt={team.alt} sizes="100vw" position="50% 62%" priority />
            </div>
          </div>
          <figcaption className="wrap caption mt-3">{team.title}. {team.detail}.</figcaption>
        </figure>
      )}
      <section aria-labelledby="story-title" className="wrap grid gap-x-[5vw] gap-y-8 py-section lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Since 2018</p>
          <h2 id="story-title" className="mt-3" data-reveal="heading">Why we started</h2>
        </div>
        <div className="space-y-5 lg:col-span-7 lg:max-w-[42rem]">
          <p className="text-lead text-navy">{story.start} {story.today}</p>
          <p className="text-charcoal/85">{story.range} More than 3,000 plots have been sold.</p>
          <p className="!mt-8"><Link href="/founder" className="link">Meet the founder</Link></p>
        </div>
      </section>
      <section aria-labelledby="values-title" className="bg-beige">
        <div className="wrap py-section">
          <p className="eyebrow">Principles</p>
          <h2 id="values-title" className="mt-3" data-reveal="heading">What we stand for</h2>
          <dl className="mt-10 grid gap-x-[4vw] sm:grid-cols-2 lg:mt-14">
            {values.map((v) => (
              <div key={v.name} className="border-t border-navy/25 py-7">
                <dt className="font-display text-h2 text-navy">{v.name}</dt>
                <dd className="mt-2 text-lead text-charcoal/85">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-label="Mission and vision" className="on-navy">
        <div className="wrap grid gap-x-[6vw] gap-y-14 py-section lg:grid-cols-2">
          {[['Our mission', story.mission], ['Our vision', story.vision]].map(([t, text]) => (
            <div key={t}>
              <p className="eyebrow">Direction</p>
              <h2 className="mt-3" data-reveal="heading">{t}</h2>
              <p className="mt-5 max-w-[36rem] text-lead text-ivory/85">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section aria-labelledby="reasons-title" className="wrap grid gap-x-[5vw] gap-y-10 py-section lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Accountability</p>
          <h2 id="reasons-title" className="mt-3" data-reveal="heading">Why families choose us</h2>
        </div>
        <dl className="lg:col-span-8">
          {reasons.map((r) => (
            <div key={r.name} className="grid gap-x-8 gap-y-1 border-t border-navy/20 py-6 last:border-b md:grid-cols-[2fr_3fr] md:items-baseline">
              <dt className="font-display text-h3 text-navy">{r.name}</dt>
              <dd className="text-charcoal/85">{r.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Invite place="about" />
    </Page>
  );
}
