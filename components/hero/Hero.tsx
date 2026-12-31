import Link from 'next/link';
import Photo from '@/components/media/Photo';
import BookLink from '@/components/ui/BookLink';
import { areas } from '@/data/places';
import { site } from '@/data/site';
import s from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" className={s.hero} aria-labelledby="hero-title">
      {/* Full-bleed authentic aerial drone photography with controlled parallax & gentle pointer drift */}
      <div className={s.mediaWrap} data-parallax="7" data-parallax-top="">
        <div className={s.follow} data-follow="10">
          <div className={s.push}>
            <Photo
              src="/hero/nagpur-plotted-aerial.webp"
              priority
              sizes="100vw"
              position="55% 58%"
              alt="Aerial architectural visualization of a gated residential plotted layout with paved internal roads, demarcated plots, landscaped central park, and homes overlooking Nagpur."
            />
          </div>
        </div>
      </div>

      {/* Atmospheric directional scrims for crisp typographic legibility without flattening the drone view */}
      <div className={s.scrim} aria-hidden="true" />

      {/* Architectural survey pin & location annotation over the aerial landscape */}
      <div className={s.annotation} aria-label="Featured plotted township visualization">
        <span className={s.pin} aria-hidden="true">
          <span className={s.pinPulse} />
          <span className={s.pinDot} />
        </span>
        <div className={s.pinCard}>
          <span className={s.pinCoords}>21.145° N · 79.088° E</span>
          <strong className={s.pinTitle}>Nagpur Plotted Living</strong>
          <span className={s.pinSub}>Gated Township · Architectural Illustration</span>
        </div>
      </div>

      {/* Editorial foreground composition */}
      <div className={`wrap ${s.content}`}>
        <div className={s.mainCol}>
          <p className={s.eyebrow}>
            <span className={s.eyebrowLine} aria-hidden="true" />
            Residential Plotted Developments · Nagpur
          </p>

          <h1 id="hero-title" className={`text-hero ${s.title}`}>
            {['Your Land.', 'Your Future.', 'Your Story.'].map((t, i) => (
              <span key={t} style={{ '--i': i } as React.CSSProperties}>
                {t}{i < 2 && '\u00a0'}
              </span>
            ))}
          </h1>

          <p className={s.lead}>
            NMRDA, NA sanctioned and RERA-compliant residential plots across Nagpur’s growth corridors — guided from first site visit to registration since {site.since}.
          </p>

          <div className={s.actions}>
            <Link href="/projects" className="btn btn-light">Explore projects</Link>
            <BookLink place="hero" className="btn btn-ghost">Book a site visit</BookLink>
            <a href="#under-your-plot" className={s.anchorLink}>
              Explore 3D plot anatomy <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Restrained architectural folio ledger on wide screens */}
        <aside className={s.ledger} aria-label="Key verified company facts">
          <dl className={s.ledgerGrid}>
            <div>
              <dt>Plots Sold</dt>
              <dd className="tabular">{site.plotsSold}</dd>
            </div>
            <div>
              <dt>Bank Loan</dt>
              <dd className="tabular">Up to {site.loanUpTo}</dd>
            </div>
            <div>
              <dt>Nagpur Areas</dt>
              <dd className="tabular">{areas.length} Corridors</dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* Subtle transition & scroll cue */}
      <a href="#about" className={s.scroll} aria-label="Scroll to company philosophy">
        <i aria-hidden="true" />
        <span>Scroll</span>
      </a>
    </section>
  );
}
