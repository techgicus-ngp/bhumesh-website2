import Gallery from '@/components/media/Gallery';
import { isLarge, photos, shot } from '@/data/people';
import { sitePhotos } from '@/data/site-photos';
import { justify } from '@/lib/justify';
import Invite from './Invite';
import Page from './Page';

const SITE_ROWS = [[2.1], [1.4, 1.1], [1.25, 0.8, 1.35], [0.78, 1.5], [1.3, 1.3], [1.6, 0.8]];
const PEOPLE = ['team-on-stage', 'wall-of-fame-2022', 'pride-of-land-2022', 'naredco-event', 'backstage-family', 'backstage-guest'];
const PEOPLE_ROWS = [[2.05], [1.45, 1.2], [1.4, 0.75, 0.85]];

export default function GalleryPage() {
  const small = photos.filter((p) => !isLarge(p));
  const large = photos.filter(isLarge).sort((a, b) => PEOPLE.indexOf(a.file) - PEOPLE.indexOf(b.file));
  const jump = 'btn btn-line !min-h-[44px]';
  return (
    <Page
      title="Gallery"
      here="Gallery"
      lead="Our project sites as they stand on the ground, and the evenings shared with our people."
      aside={<div className="flex flex-wrap gap-3"><a href="#sites" className={jump}>Project sites</a><a href="#people" className={jump}>People and events</a></div>}
    >
      <section id="sites" aria-labelledby="g-sites" className="wrap pb-section">
        <p className="eyebrow">Field Journal</p>
        <h2 id="g-sites" className="mb-8 mt-2 lg:mb-12" data-reveal="heading">Project sites</h2>
        <Gallery label="Photos of our project sites" className="justified max-md:grid max-md:gap-y-9" shots={justify(sitePhotos, SITE_ROWS)} />
      </section>
      <section id="people" aria-labelledby="g-people" className="bg-beige">
        <div className="wrap py-section">
          <p className="eyebrow">Our Community</p>
          <h2 id="g-people" className="mt-2" data-reveal="heading">People and events</h2>
          <p className="mb-8 mt-4 text-lead text-charcoal/80 lg:mb-12">Award evenings, company gatherings and backstage moments.</p>
          <Gallery
            label="Photos of people and events"
            className="justified max-md:grid max-md:gap-y-9"
            shots={justify(large.map((p) => ({ ...shot(p), position: p.file === 'team-on-stage' ? '50% 62%' : '50% 30%' })), PEOPLE_ROWS)}
          />
          <Gallery
            label="More photos of events"
            className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-[1.7vw]"
            shots={small.map((p) => ({ ...shot(p), ratio: '7/5', position: '50% 30%', sizes: '(max-width: 767px) 46vw, 32vw' }))}
          />
        </div>
      </section>
      <Invite place="gallery" />
    </Page>
  );
}
