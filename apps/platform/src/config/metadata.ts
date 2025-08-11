import type { Metadata } from 'next';

const APP_NAME = 'SaaS Platform';
const APP_DESCRIPTION =
  'Modern SaaS application platform with authentication and multi-tenant support.';

export const siteConfig = {
  name: APP_NAME,
  description: APP_DESCRIPTION,
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:4000', // Default for local dev
  ogImage: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:4000'}/og-platform.png`, // Placeholder
  links: {
    twitter: 'https://twitter.com/yourhandle', // Placeholder
    // Add other relevant links
  },
};

export const baseMetadata: Metadata = {
  applicationName: APP_NAME,
  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: APP_NAME,
    title: APP_NAME,
    description: APP_DESCRIPTION,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${APP_NAME} Open Graph Image`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: APP_NAME,
    description: APP_DESCRIPTION,
    images: [siteConfig.ogImage],
    // creator: '@yourhandle', // Placeholder
  },
  // icons: { // Example, adjust paths as needed
  //   icon: '/favicon.ico',
  //   shortcut: '/favicon-16x16.png',
  //   apple: '/apple-touch-icon.png',
  // },
  // manifest: `${siteConfig.url}/site.webmanifest`, // Example
};
