import ContactLink from '@/components/ui/ContactLink';
import VisitForm from '@/components/ui/VisitForm';
import { askLink, officeLine, officeMap, site } from '@/data/site';
import Page from './Page';

const row = 'grid gap-x-6 gap-y-1 border-t border-navy/20 py-5 sm:grid-cols-[7.5rem_1fr] lg:grid-cols-1 xl:grid-cols-[7.5rem_1fr]';
const big = 'tabular block font-display text-h3 text-navy underline-offset-[6px] hover:underline hover:decoration-1';

export default function ContactPage() {
  return (
    <Page title="Come and see your plot." here="Contact" lead="Call, WhatsApp or fill the form. We arrange a guided free site visit.">
      <div className="wrap grid gap-x-[6vw] gap-y-14 pb-section lg:grid-cols-12">
        <dl className="border-b border-navy/20 lg:col-span-5 lg:self-start">
          <div className={row}>
            <dt className="pt-1 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-terracotta-deep">Phone</dt>
            <dd>{site.phones.map((p) => <ContactLink key={p.href} href={p.href} event="call" place="contact" className={big}>{p.label}</ContactLink>)}</dd>
          </div>
          <div className={row}>
            <dt className="pt-1 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-terracotta-deep">WhatsApp</dt>
            <dd><ContactLink href={askLink} event="whatsapp" place="contact" className={big}>Start a chat</ContactLink></dd>
          </div>
          <div className={row}>
            <dt className="pt-1 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-terracotta-deep">Email</dt>
            <dd><a href={`mailto:${site.email}`} className={`${big} break-words`}>{site.email}</a></dd>
          </div>
          <div className={row}>
            <dt className="pt-1 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-terracotta-deep">Office</dt>
            <dd className="max-w-[34ch] text-small text-charcoal/85">
              {officeLine}
              <ContactLink href={officeMap} event="map" place="contact" className="link mt-2 table">Find the office on Google Maps</ContactLink>
            </dd>
          </div>
          <div className={row}>
            <dt className="pt-1 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-terracotta-deep">Follow</dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-1">
              {site.social.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener" className="py-0.5 text-small underline decoration-1 underline-offset-4 hover:text-terracotta-deep">
                  {s.label}
                </a>
              ))}
            </dd>
          </div>
        </dl>
        <section id="visit" aria-labelledby="visit-title" className="border border-navy/15 bg-beige/55 p-5 sm:p-9 lg:col-span-7 xl:p-12">
          <p className="eyebrow">Nagpur Office Desk</p>
          <h2 id="visit-title" className="mb-7 mt-2">Book a free site visit</h2>
          <VisitForm />
        </section>
      </div>
    </Page>
  );
}
