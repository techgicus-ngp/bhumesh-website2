import Link from 'next/link';
import Gallery from '@/components/media/Gallery';
import { sitePhotos } from '@/data/site-photos';
import { justify } from '@/lib/justify';

const ROWS = [[1.72, 1.1], [1.25, 0.8, 1.35], [1.45, 0.78, 1.1]];

export default function SiteGallery() {
  return (
    <section id="real-sites" aria-labelledby="sites-title" className="wrap py-section">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-navy/15 pb-7 lg:mb-12">
        <div>
          <p className="eyebrow">Field Journal</p>
          <h2 id="sites-title" className="mt-3" data-reveal="heading">Real sites. Real progress.</h2>
        </div>
        <Link href="/gallery" className="link">See all site photographs</Link>
      </div>
      <Gallery label="Photos of our project sites" className="snap-strip justified" shots={justify(sitePhotos, ROWS)} />
    </section>
  );
}
