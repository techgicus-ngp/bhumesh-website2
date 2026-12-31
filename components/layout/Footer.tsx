import Link from 'next/link';
import ContactLink from '@/components/ui/ContactLink';
import { askLink, headerLinks, moreLinks, officeLine, officeMap, site } from '@/data/site';
import { asset } from '@/lib/asset';

const item = 'inline-flex min-h-[36px] items-center text-ivory/85 underline-offset-4 transition-colors hover:text-ivory hover:underline';

export default function Footer() {
  return (
    <footer className="on-navy pb-[76px] md:pb-0">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-16 md:gap-x-10 md:gap-y-12 md:grid-cols-12 md:py-16">
        <div className="col-span-2 md:col-span-12 lg:col-span-3">
          <Link href="/" aria-label="Bhumesh Realtors home" className="inline-block"><img src={asset('/brand/seal.webp')} width={800} height={800} alt="Bhumesh Realtors, A Tradition of Trust" loading="lazy" className="h-36 w-36" /></Link>
          <address className="mt-6 max-w-[34ch]">{officeLine}</address>
          <ContactLink href={officeMap} event="map" place="footer" className="link mt-3 inline-block">Find the office on Google Maps</ContactLink>
        </div>
        <nav aria-label="Pages" className="md:col-span-4 lg:col-span-2"><h2 className="mb-3 !text-h3">Explore</h2><ul>{headerLinks.map((l) => <li key={l.href}><Link className={item} href={l.href}>{l.label}</Link></li>)}</ul></nav>
        <nav aria-label="Buying" className="md:col-span-4 lg:col-span-2"><h2 className="mb-3 !text-h3">Buying</h2><ul>{moreLinks.map((l) => <li key={l.href}><Link className={item} href={l.href}>{l.label}</Link></li>)}</ul></nav>
        <div className="md:col-span-4 lg:col-span-2"><h2 className="mb-3 !text-h3">Follow</h2><ul>{site.social.map((s) => <li key={s.href}><a className={item} href={s.href} target="_blank" rel="noopener">{s.label}</a></li>)}</ul></div>
        <div className="col-span-2 md:col-span-12 lg:col-span-3"><h2 className="mb-3 !text-h3">Talk to us</h2>
          <ul>
            {site.phones.map((p) => <li key={p.href}><ContactLink className={item} href={p.href} event="call" place="footer">{p.label}</ContactLink></li>)}
            <li><ContactLink className={item} href={askLink} event="whatsapp" place="footer">WhatsApp</ContactLink></li>
            <li><a className={item} href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap"><div className="flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-ivory/20 py-7 text-small text-ivory/75">
        <p className="max-w-[72ch]">© {new Date().getFullYear()} Bhumesh Realtors. Rates and availability can change. Please confirm with our office before you book.</p>
        <p className="flex gap-6"><Link className="underline-offset-4 hover:underline" href="/privacy">Privacy policy</Link><Link className="underline-offset-4 hover:underline" href="/terms">Terms</Link></p>
      </div></div>
    </footer>
  );
}
