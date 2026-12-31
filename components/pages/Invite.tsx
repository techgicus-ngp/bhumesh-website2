import BookLink from '@/components/ui/BookLink';
import ContactLink from '@/components/ui/ContactLink';
import { askLink } from '@/data/site';

/** The invitation at the end of an inner page. */
export default function Invite({ title = 'Come and see your plot.', place }: { title?: string; place: string }) {
  return (
    <section aria-label={title} className="border-t border-navy/15 bg-beige">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-8 py-[clamp(64px,8vw,120px)]">
        <div>
          <p className="eyebrow">Site Visit</p>
          <h2 className="mt-2" data-reveal="heading">{title}</h2>
          <p className="mt-4 text-lead text-charcoal/80">Free site visit. No hidden charges. Support until registration.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <BookLink place={place}>Book a site visit</BookLink>
          <ContactLink href={askLink} event="whatsapp" place={place} className="btn btn-line">Ask on WhatsApp</ContactLink>
        </div>
      </div>
    </section>
  );
}
