import manifest from '@/data/photo-manifest.json';
import { asset } from '@/lib/asset';

type Entry = { w: number; h: number; widths: number[]; color: string };
const photos = manifest as Record<string, Entry>;
/** The width and height of a photo, by its path in /public. */
export const photoSize = (src: string): Entry | undefined => photos[src];

type Props = { src: string; alt: string; sizes: string; className?: string; priority?: boolean; /** CSS object-position, to keep the subject in frame. */ position?: string; style?: React.CSSProperties };

/**
 * A photo in AVIF and WebP at the width the screen needs. The files are made by `npm run photos`.
 * next/image is not used because its picture service is switched off for this site (see next.config.mjs), and without it
 * next/image would send every phone the full-size file.
 */
export default function Photo({ src, alt, sizes, className, priority, position, style }: Props) {
  const p = photos[src];
  const common = { alt, className, loading: priority ? 'eager' : 'lazy', decoding: 'async', style: { objectPosition: position, backgroundColor: p?.color, ...style } } as const;
  if (!p) return <img src={asset(src)} {...common} />; // not processed yet: show the original
  const name = src.slice(1).replace(/\.webp$/, '').replaceAll('/', '--');
  const set = (type: string) => p.widths.map((w) => `${asset(`/photos/${name}-${w}.${type}`)} ${w}w`).join(', ');
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img src={asset(`/photos/${name}-${p.widths[Math.min(2, p.widths.length - 1)]}.webp`)} srcSet={set('webp')} sizes={sizes} width={p.w} height={p.h} fetchPriority={priority ? 'high' : undefined} {...common} />
    </picture>
  );
}
