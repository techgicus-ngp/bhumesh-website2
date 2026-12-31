import Link from 'next/link';
import { site } from '@/data/site';

export type Crumb = { label: string; href: string };

/** The way back, for people and for search engines. */
export function Crumbs({ crumbs = [], here }: { crumbs?: Crumb[]; here: string }) {
  const trail = [{ label: 'Home', href: '/' }, ...crumbs];
  const schema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [...trail, { label: here, href: '' }].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, ...(c.href ? { item: site.url + c.href } : {}) })) };
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap gap-x-2 text-small">
          {trail.map((c) => <li key={c.href} className="after:ml-2 after:text-charcoal/50 after:content-['/']"><Link href={c.href} className="inline-block py-1 underline-offset-4 hover:underline">{c.label}</Link></li>)}
          <li aria-current="page" className="py-1 text-charcoal/75">{here}</li>
        </ol>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}

/** Frame of an inner page: the way back, a title, a short lead, then the content of that page. */
export default function Page({ title, lead, crumbs, here, aside, children }: { title: string; lead?: string; crumbs?: Crumb[]; here: string; /** Stands beside the title on wide screens. */ aside?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <main id="main" className="pt-[var(--bar)]">
      <header className="wrap pb-[clamp(36px,4.5vw,72px)] pt-7 md:pt-10">
        <Crumbs crumbs={crumbs} here={here} />
        <div className="mt-[clamp(28px,4vw,64px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div><h1 className="max-w-[14em]" data-arrive="heading">{title}</h1>{lead && <p className="mt-5 max-w-text text-lead">{lead}</p>}</div>
          {aside}
        </div>
      </header>
      {children}
    </main>
  );
}
