import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { SERVICES } from '@/lib/services';
import { ZONES } from '@/lib/zones';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly') =>
    ({ url: `${SITE.url}${path}`, lastModified: now, changeFrequency, priority });
  return [
    u('', 1, 'weekly'),
    u('/services', 0.9),
    ...SERVICES.map((s) => u(`/services/${s.slug}`, 0.9)),
    u('/nettoyage-paris-ile-de-france', 0.8),
    ...ZONES.map((z) => u(`/zones/${z.slug}`, 0.7)),
    u('/devis', 0.8),
  ];
}
