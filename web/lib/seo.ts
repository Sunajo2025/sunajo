import type { Metadata } from 'next';

export const siteUrl = 'https://www.sunajo.com';

export function canonicalUrl(path: string) {
  return path === '/' ? siteUrl : new URL(path, siteUrl).href;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const canonical = canonicalUrl(path);
  const fullTitle = `${title} | Sunajo`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: 'Sunajo',
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: fullTitle,
      description,
      creator: '@sunajo_official',
    },
  };
}
