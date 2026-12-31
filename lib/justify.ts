import type { Shot } from '@/components/media/Gallery';

/**
 * Sets photos in rows that end on one line, without gaps. Each number is the width of a photo divided by its height;
 * photos of one row share its full width, so they all get the same height. The list needs the class "justified".
 */
export function justify<T extends Shot>(shots: T[], rows: number[][]): T[] {
  let n = 0;
  return rows.flatMap((row) => {
    const all = row.reduce((a, b) => a + b, 0);
    return row.flatMap((r) => {
      const s = shots[n++];
      const share = r / all;
      return s ? [{ ...s, ratio: String(r), width: `calc((100% - ${row.length - 1} * var(--gap)) * ${share.toFixed(5)} - 0.1px)`, sizes: `(max-width: 767px) 100vw, ${Math.ceil(share * 92)}vw` }] : [];
    });
  });
}
