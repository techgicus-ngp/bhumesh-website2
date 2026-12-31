import type { Metadata } from 'next';
import { site } from '@/data/site';

/** Title, description, address and the preview that WhatsApp and Facebook show when a page is shared. */
export function meta({ title, description, path, image = '/brand/share.jpg', full }: { title: string; description: string; path: string; image?: string; /** The title is already complete. */ full?: boolean }): Metadata {
  const whole = full ? title : `${title} | ${site.name}`;
  const text = description.length <= 160 ? description : `${description.slice(0, 157).replace(/\s+\S*$/, '')}...`;
  return {
    title: { absolute: whole }, description: text, alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'en_IN', siteName: site.name, title: whole, description: text, url: path, images: [{ url: image, alt: whole }] },
    twitter: { card: 'summary_large_image', title: whole, description: text, images: [image] },
  };
}
