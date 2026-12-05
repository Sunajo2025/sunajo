import type { MetadataRoute } from 'next';
import { canonicalUrl } from '@/lib/seo';

const pages = [
  '/',
  '/services',
  '/products',
  '/about',
  '/capabilities',
  '/contact',
  '/careers',
  '/calendly',
  '/privacy',
  '/terms',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: canonicalUrl(path),
  }));
}
