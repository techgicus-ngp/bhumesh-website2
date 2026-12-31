import Photo from '@/components/media/Photo';
import BookLink from '@/components/ui/BookLink';
import ContactLink from '@/components/ui/ContactLink';
import VisitForm from '@/components/ui/VisitForm';
import { askLink, officeLine, officeMap, site } from '@/data/site';

export default function FinalCall() {
  return (
    <section id="final" aria-labelledby="final-title">
      <div className="relative isolate flex min-h-[68svh] items-end overflow-hidden bg-navy">
        <div data-parallax="6" className="absolute inset-x-0 -top-[7%] -z-10 h-[114%] [&_img]:h-full [&_img]:w-full [&_img]:object-cover">
          <Photo
            src="/projects/sai-rachna-nagri/site-4.webp"
            alt="A new road through marked plots runs to the horizon under an evening sky."
            sizes="100vw"
            position="50% 40%"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/95 via-navy/50 to-navy/20" />
        <div className="wrap pb-[clamp(48px,7vw,100px)] pt-36">
          <p className="eyebrow">Guided Site Visits</p>
          <h2 id="final-title" className="mt-3 max-w-[16em] !text-h1 !text-ivory" data-reveal="heading">
            Your Next Chapter Could Begin with the Right Piece of Land.
          </h2>
          <p className="mt-5 max-w-[38rem] text-lead text-ivory/85">
            Free site visit. Transparent documentation. Support until registration.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookLink place="final call" className="btn btn-light">Book a site visit</BookLink>
            <ContactLink href={site.phones[0].href} event="call" place="final call" className="btn btn-ghost">
              Call {site.phones[0].label}
            </ContactLink>
            <ContactLink href={askLink} event="whatsapp" place="final call" className="btn btn-ghost">
              Ask on WhatsApp
            </ContactLink>
          </div>
        </div>
      </div>

      <div id="visit" className="wrap grid gap-x-[6vw] gap-y-10 py-section lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Nagpur Office Desk</p>
          <h3 className="mt-3 !text-h2" data-reveal="heading">Book a free site visit</h3>
          <p className="mt-5 max-w-text text-charcoal/80">
            Tell us which project or plot caught your attention. Our team will confirm a convenient visit time and bring the sanctioned layout papers.
          </p>
          <dl className="mt-9 space-y-6 border-t border-navy/15 pt-6">
            <div>
              <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-terracotta-deep">Phone</dt>
              <dd className="tabular mt-1 font-display text-h3 text-navy">
                {site.phones.map((p) => (
                  <ContactLink key={p.href} href={p.href} event="call" place="visit" className="block underline-offset-4 hover:underline">
                    {p.label}
                  </ContactLink>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-terracotta-deep">Office</dt>
              <dd className="mt-1 max-w-[34ch] text-small text-charcoal/85">
                {officeLine}
                <ContactLink href={officeMap} event="map" place="visit" className="link mt-2 table">
                  Find the office on Google Maps
                </ContactLink>
              </dd>
            </div>
          </dl>
        </div>
        <div className="border border-navy/15 bg-beige/45 p-5 sm:p-8 lg:col-span-7 xl:p-10">
          <VisitForm />
        </div>
      </div>
    </section>
  );
}
