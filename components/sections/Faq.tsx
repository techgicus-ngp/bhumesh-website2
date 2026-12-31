'use client';
import { useState } from 'react';
import ContactLink from '@/components/ui/ContactLink';
import { faqs } from '@/data/copy';
import { askLink, site } from '@/data/site';

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-beige">
      <div className="wrap grid gap-x-[5vw] gap-y-10 py-section lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--bar)+40px)]">
            <p className="eyebrow">Buyer Clarity</p>
            <h2 id="faq-title" className="mt-3" data-reveal="heading">Questions buyers ask.</h2>
            <p className="mt-5 max-w-[26rem] text-charcoal/80">
              Clear answers on approvals, bank loans, token booking, and registration timelines. Speak directly with our Nagpur team if you need project-specific paperwork.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ContactLink href={askLink} event="whatsapp" place="faq" className="btn btn-main">Ask on WhatsApp</ContactLink>
              <ContactLink href={site.phones[0].href} event="call" place="faq" className="btn btn-line">Call us</ContactLink>
            </div>
          </div>
        </div>
        <div className="border-b border-navy/20 lg:col-span-8">
          {faqs.map((f, i) => (
            <div key={f.q} data-open={open === i || undefined} className="group border-t border-navy/20">
              <h3>
                <button
                  type="button"
                  id={`q${i}`}
                  aria-expanded={open === i}
                  aria-controls={`a${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-terracotta-deep md:py-6"
                >
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="relative mt-[0.35em] h-4 w-4 flex-none before:absolute before:inset-x-0 before:top-1/2 before:h-[1.5px] before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-[1.5px] after:-translate-x-1/2 after:bg-current after:transition-transform after:duration-300 group-data-[open]:after:scale-y-0"
                  />
                </button>
              </h3>
              <div id={`a${i}`} role="region" aria-labelledby={`q${i}`} className="fold">
                <div><p className="max-w-[44rem] pb-7 pr-10 text-charcoal/85">{f.a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
