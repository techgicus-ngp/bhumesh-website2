import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectPage from '@/components/pages/ProjectPage';
import { liveProjects, rateLabel } from '@/data/projects';
import { meta } from '@/lib/meta';

type Props = { params: { slug: string } };
/** Projects with published: false have no page until the client confirms them. */
export const dynamicParams = false;
export const generateStaticParams = () => liveProjects.map((p) => ({ slug: p.slug }));
const find = (slug: string) => liveProjects.find((p) => p.slug === slug);

export function generateMetadata({ params }: Props): Metadata {
  const p = find(params.slug);
  if (!p) return {};
  // A 1200 x 630 JPG, because some chat apps do not show WebP pictures. Make one for each project that has a photo.
  const image = p.images.some((i) => i.kind === 'photo') ? `/projects/${p.slug}/share.jpg` : '/brand/share.jpg';
  return meta({ title: `${p.name}, ${p.area}: plots in Nagpur`, description: `${rateLabel(p)}.${p.rera ? ` RERA No. ${p.rera}.` : ''} ${p.summary}`, path: `/projects/${p.slug}`, image });
}
export default function Route({ params }: Props) {
  const p = find(params.slug);
  if (!p) notFound();
  return <ProjectPage project={p} />;
}
