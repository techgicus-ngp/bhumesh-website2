'use client';
import { track } from '@/lib/track';

/** Phone, WhatsApp and map links that are counted in the site statistics. */
export default function ContactLink({ href, event, place, className, children }: { href: string; event: 'call' | 'whatsapp' | 'map'; place: string; className?: string; children: React.ReactNode }) {
  const out = event === 'call' ? {} : { target: '_blank', rel: 'noopener' };
  return <a href={href} className={className} onClick={() => track(event, place)} {...out}>{children}</a>;
}
