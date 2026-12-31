/**
 * Makes every photo ready for the web: AVIF and WebP in several widths, plus a manifest with sizes and a
 * placeholder colour, so pages never jump while pictures load.
 *
 * Run it after adding or changing a picture in public/people or public/projects:
 *   npm run photos              only new and changed pictures
 *   npm run photos -- --all     every picture again (several minutes)
 *
 * Site photos get one light, natural grade (a little contrast and warmth). Photos of people and layout plans are only resized.
 */
import { mkdir, readdir, stat, unlink, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import sharp from 'sharp';

const ROOT = 'public', OUT = 'public/photos', MANIFEST = 'data/photo-manifest.json';
const ALL = process.argv.includes('--all');
const WIDTHS = [480, 800, 1200, 1600, 2000];

/** Parts that are cut away, as shares of the photo: a parked trolley, a smudge from the lens in the sky, and a hand at the edge. */
const CUT = { 'hero/anandam-elite-4-home': { left: 0.206 }, 'projects/anandam-elite-isasani/site-': { top: 0.27 }, 'projects/anandam-elite-9-10-dongargaon/site-1.': { right: 0.08 } };

const walk = async (dir) => (await Promise.all((await readdir(dir, { withFileTypes: true })).map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])))).flat();
const grade = (img, path) => {
  if (path.includes('/hero/')) return img.linear([1.16, 1.12, 1.03], [-10, -9, -6]).modulate({ saturation: 1.16 });
  if (/\/projects\/.+\/site-\d+\./.test(path)) return img.linear([1.07, 1.05, 1.02], [-6, -5, -4]).modulate({ saturation: 1.05 });
  return img;
};

await mkdir(OUT, { recursive: true });
const files = (await Promise.all(['people', 'projects', 'hero'].map((d) => walk(join(ROOT, d))))).flat().filter((f) => f.endsWith('.webp')).sort();
const manifest = {}, keep = new Set();
const time = (f) => stat(f).then((s) => s.mtimeMs, () => 0);

for (const file of files) {
  const key = `/${relative(ROOT, file)}`;
  const name = key.slice(1).replace(/\.webp$/, '').replaceAll('/', '--');
  const full = await sharp(file).metadata(), cut = Object.entries(CUT).find(([k]) => key.includes(k))?.[1] ?? {};
  const top = Math.round(full.height * (cut.top ?? 0)), left = Math.round(full.width * (cut.left ?? 0)), w = Math.round(full.width * (1 - (cut.right ?? 0))) - left, h = full.height - top;
  const open = () => grade(sharp(file).extract({ left, top, width: w, height: h }), file);
  // A photo is never enlarged. Its own width is the last step.
  const widths = [...WIDTHS.filter((x) => x < w * 0.92), w];
  const plan = file.includes('layout-plan');
  for (const width of widths) {
    const webp = `${name}-${width}.webp`, avif = `${name}-${width}.avif`;
    keep.add(webp).add(avif);
    if (!ALL && (await time(join(OUT, avif))) > (await time(file))) continue;
    const base = () => open().resize({ width });
    await base().webp({ quality: plan ? 84 : 78 }).toFile(join(OUT, webp));
    await base().avif({ quality: plan ? 66 : file.includes('/hero/') ? 48 : 56, effort: 3 }).toFile(join(OUT, avif));
  }
  const { data } = await open().resize(1, 1).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  manifest[key] = { w, h, widths, color: `#${[...data].map((v) => v.toString(16).padStart(2, '0')).join('')}` };
}
// Versions of pictures that are gone are removed.
for (const f of await readdir(OUT)) if (!keep.has(f)) await unlink(join(OUT, f));
await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 1)}\n`);
console.log(`${files.length} photos ready`);
