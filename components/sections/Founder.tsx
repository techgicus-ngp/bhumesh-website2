import Link from 'next/link';
import Gallery from '@/components/media/Gallery';
import Photo from '@/components/media/Photo';
import { story } from '@/data/copy';
import { founderPortrait, photo, photos, shot } from '@/data/people';
import { site } from '@/data/site';
import { justify } from '@/lib/justify';

const PAIR = ['wall-of-fame-2022', 'pride-of-land-2022'];

/** Human trust chapter: Mr. Bhumesh portrait, company mission/vision, industry recognition, and community gatherings. */
export default function Founder() {
  const pair = PAIR.map(photo).filter((p) => !!p).map((p) => ({ ...shot(p!), position: '50% 35%' }));
  const more = photos.filter((p) => !['team-on-stage', 'naredco-event', ...PAIR].includes(p.file) && !p.children).slice(0, 6);
  return (
    <section id="founder" aria-labelledby="founder-title" className="overflow-hidden">
      <div className="on-navy grid lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)]">
        <div className="frame frame-zoom h-[112vw] max-h-[82svh] lg:h-auto lg:max-h-none" data-reveal="photo">
          <div data-parallax="4" className="absolute inset-x-0 -top-[4%] h-[108%]">
            <Photo src={founderPortrait.src} alt={founderPortrait.alt} sizes="(max-width: 1023px) 100vw, 44vw" position="50% 14%" />
          </div>
        </div>
        <div className="flex flex-col justify-center gap-8 px-gutter py-section lg:gap-9 lg:pl-[5vw] min-[1600px]:pr-[max(var(--gutter),calc((100vw-1600px)/2+var(--gutter)))]">
          <div>
            <p className="eyebrow">Leadership & Accountability</p>
            <h2 id="founder-title" className="mt-3 !text-[clamp(2.5rem,4.8vw,5rem)] !leading-none" data-reveal="heading">
              {site.founder}
            </h2>
            <p className="mt-3 text-lead text-ivory/80">Founder, {site.name}</p>
          </div>
          <p className="max-w-[26em] font-display text-[clamp(1.375rem,1.95vw,1.9rem)] leading-snug text-ivory" data-reveal="fade">
            {story.start}
          </p>
          <dl className="grid gap-x-10 gap-y-6 border-t border-ivory/20 pt-7 sm:grid-cols-2">
            <div>
              <dt className="font-display text-h3 text-gold">Our mission</dt>
              <dd className="mt-2 text-small leading-relaxed text-ivory/80">{story.mission}</dd>
            </div>
            <div>
              <dt className="font-display text-h3 text-gold">Our vision</dt>
              <dd className="mt-2 text-small leading-relaxed text-ivory/80">{story.vision}</dd>
            </div>
          </dl>
          <Gallery label="Mr. Bhumesh on stage" className="justified max-md:grid max-md:gap-6" shots={justify(pair, [[1.42, 1.18]])} />
          <div>
            <Link href="/founder" className="btn btn-light">Read founder story</Link>
          </div>
        </div>
      </div>

      <div id="gallery" className="wrap py-section">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div>
            <p className="eyebrow">Our Community</p>
            <h3 className="mt-3 !text-h2" data-reveal="heading">Evenings with our people.</h3>
          </div>
          <Link href="/gallery" className="link">Open the full gallery</Link>
        </div>
        <Gallery
          label="Photos of events"
          className="strip"
          shots={more.map((p) => ({ ...shot(p), ratio: '7/5', position: '50% 30%', sizes: '400px' }))}
        />
      </div>
    </section>
  );
}
