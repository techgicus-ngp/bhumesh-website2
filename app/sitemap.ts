import type { MetadataRoute } from 'next';
import { liveProjects } from '@/data/projects';
import { site } from '@/data/site';
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/projects', '/about', '/founder', '/gallery', '/contact', '/privacy', '/terms', ...liveProjects.map((p) => `/projects/${p.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: p.startsWith('/projects') || !p ? 'weekly' : 'yearly', priority: !p ? 1 : p.startsWith('/projects') ? 0.8 : 0.4 }));
}
