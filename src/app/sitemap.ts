import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/seo';
import { locales } from '@/i18n/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({
      url: `${siteConfig.url}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    });
  }

  return entries;
}
