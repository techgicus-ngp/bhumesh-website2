import type { Metadata } from 'next';
import Link from 'next/link';
import Page from '@/components/pages/Page';
export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };
export default function NotFound() {
  return <Page title="This page is not on the map." here="Not found" lead="The address may have changed. All our projects are one step away."><div className="wrap flex flex-wrap gap-3 pb-section"><Link href="/projects" className="btn btn-main">See all projects</Link><Link href="/" className="btn btn-line">Go to the homepage</Link></div></Page>;
}
