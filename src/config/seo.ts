import type { Metadata, Viewport } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'My DApp';

export const siteConfig = {
  name: SITE_NAME,
  url: SITE_URL,
  description: 'A Next.js DApp with Web3 integration powered by Viem',
  locale: 'vi_VN',
  themeColor: '#000000',
} as const;

export const defaultViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: siteConfig.themeColor,
};

export function createMetadata(override: Metadata = {}): Metadata {
  const title = override.title ?? siteConfig.name;
  const description =
    (override.description as string) ?? siteConfig.description;

  const robots =
    override.robots != null
      ? override.robots
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1 as const,
            'max-image-preview': 'large' as const,
            'max-snippet': -1 as const,
          },
        };

  return {
    metadataBase: new URL(siteConfig.url),

    title: {
      default: siteConfig.name,
      template: `%s | ${siteConfig.name}`,
      ...(typeof title === 'string' ? { default: title } : title != null && typeof title === 'object' ? title : {}),
    },

    description,

    keywords: override.keywords ?? [],

    authors: override.authors ?? [{ name: siteConfig.name }],

    creator: siteConfig.name,
    publisher: siteConfig.name,

    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },

    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url: siteConfig.url,
      siteName: siteConfig.name,
      title: typeof title === 'string' ? title : siteConfig.name,
      description,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
      ...(override.openGraph && typeof override.openGraph === 'object' ? override.openGraph : {}),
    },

    twitter: {
      card: 'summary_large_image',
      title: typeof title === 'string' ? title : siteConfig.name,
      description,
      images: ['/og-image.png'],
      ...(override.twitter && typeof override.twitter === 'object' ? override.twitter : {}),
    },

    robots,

    alternates: {
      canonical: siteConfig.url,
      ...(override.alternates && typeof override.alternates === 'object' ? override.alternates : {}),
    },

    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon-16x16.png',
      apple: '/apple-touch-icon.png',
    },

    manifest: '/site.webmanifest',
  };
}
