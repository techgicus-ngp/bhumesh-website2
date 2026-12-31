import Link from 'next/link';
import Gallery from '@/components/media/Gallery';
import Photo from '@/components/media/Photo';
import { story, values } from '@/data/copy';
import { founderPortrait, isLarge, photo, photos, shot } from '@/data/people';
import { site } from '@/data/site';
import { justify } from '@/lib/justify';
import Invite from './Invite';
import { Crumbs } from './Page';

const FACTS: [string, string][] = [
  ['Company', site.name],
  ['Founder', site.founder],
  ['Values', values.map((v) => v.name).join(', ')],
  ['Based in', `${site.address.city}, ${site.address.region}`],
];
const STAGE = ['wall-of-fame-2022', 'pride-of-land-2022'];

/** A portrait and a story, set like an architectural editorial feature. */
export default function FounderPage() {
  const together = photo('naredco-event');
  const evenings = STAGE.map(photo).filter((p) => !!p).map((p) => shot(p!));
  const more = photos.filter((p) => !isLarge(p));
  return (
    <main id="main" className="pt-[var(--bar)]">
      <header className="grid lg:min-h-[min(calc(100svh-var(--bar)),860px)] lg:grid-cols-[1.12fr_0.88fr]">
        <div className="flex flex-col px-gutter pb-10 pt-7 md:pt-10 lg:pb-[clamp(36px,4vw,64px)] min-[1600px]:pl-[calc((100vw-1600px)/2+var(--gutter))]">
          <Crumbs here="Founder" />
          <div className="my-auto pt-10">
            <p className="eyebrow">Founder Profile</p>
            <h1 className="mt-3 whitespace-nowrap !text-[clamp(2.75rem,5.8vw,6.25rem)] !leading-none" data-arrive="heading">
              {site.founder}
            </h1>
            <p className="mt-4 text-lead text-charcoal/80">Founder, {site.name}</p>
            <p className="mt-7 max-w-[25em] font-display text-[clamp(1.375rem,2vw,2rem)] leading-snug text-navy">{story.start}</p>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-x-6 border-t border-navy/20 pt-6">
            {[['Started in', String(site.since)], ['Plots sold', site.plotsSold], ['Bank loan, up to', site.loanUpTo]].map(([k, v]) => (
              <div key={k} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-small text-charcoal/75">{k}</dt>
                <dd className="tabular font-display text-h2 text-navy">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="frame h-[112vw] max-h-[84svh] lg:h-auto lg:max-h-none" data-arrive="photo">
          <div className="h-full lg:absolute lg:inset-0">
            <Photo src={founderPortrait.src} alt={founderPortrait.alt} sizes="(max-width: 1023px) 100vw, 46vw" priority position="50% 12%" />
          </div>
        </div>
      </header>

      <section aria-label="The company today" className="wrap grid items-center gap-x-[5vw] gap-y-10 py-section lg:grid-cols-12">
        {together && (
          <figure className="lg:col-span-6">
            <div className="frame aspect-[3/2]" data-reveal="photo">
              <Photo src={`/people/${together.file}.webp`} alt={together.alt} sizes="(max-width: 1023px) 100vw, 46vw" />
            </div>
            <figcaption className="caption mt-3">{together.title}</figcaption>
          </figure>
        )}
        <div className="lg:col-span-6">
          <p className="eyebrow">Guidance Today</p>
          <p className="mt-3 font-display text-[clamp(1.625rem,2.7vw,2.625rem)] leading-tight text-navy" data-reveal="fade">
            {story.today}
          </p>
          <p className="mt-6 max-w-text text-charcoal/85">{story.range}</p>
          <p className="mt-6"><Link href="/projects" className="link">See all projects</Link></p>
        </div>
      </section>

      <section aria-labelledby="stage-title" className="on-navy">
        <div className="wrap py-section">
          <p className="eyebrow">Industry Recognition</p>
          <h2 id="stage-title" className="mb-8 mt-3 lg:mb-12" data-reveal="heading">On stage</h2>
          <Gallery label="Mr. Bhumesh on stage" className="justified max-md:grid max-md:gap-y-9" shots={justify(evenings, [[1.5, 1.25]])} />
        </div>
      </section>

      <section aria-label="Mission and vision" className="wrap grid gap-x-[6vw] gap-y-14 py-section lg:grid-cols-2">
        {[['Our mission', story.mission], ['Our vision', story.vision]].map(([t, text]) => (
          <div key={t} className="border-t border-navy/25 pt-7">
            <h2 data-reveal="heading">{t}</h2>
            <p className="mt-5 max-w-[36rem] text-lead text-charcoal/85">{text}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="more-title" className="wrap overflow-hidden pb-section">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 id="more-title" data-reveal="heading">More evenings</h2>
          <Link href="/gallery" className="link">Open the gallery</Link>
        </div>
        <Gallery label="Photos of events" className="strip" shots={more.map((p) => ({ ...shot(p), ratio: '7/5', position: '50% 30%', sizes: '360px' }))} />
      </section>

      <section aria-labelledby="facts-title" className="wrap grid gap-x-[5vw] gap-y-8 pb-section lg:grid-cols-12">
        <h2 id="facts-title" className="lg:col-span-4" data-reveal="heading">In short</h2>
        <dl className="border-b border-navy/20 lg:col-span-8">
          {FACTS.map(([k, v]) => (
            <div key={k} className="grid gap-x-8 border-t border-navy/20 py-4 sm:grid-cols-[2fr_3fr]">
              <dt className="text-charcoal/75">{k}</dt>
              <dd className="font-semibold text-navy">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Invite place="founder" />
    </main>
  );
}
