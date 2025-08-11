import type { Metadata } from 'next';

const APP_NAME = 'National Ag Marketing';
const APP_DESCRIPTION =
  'Discover National Ag: Your trusted partner in agricultural finance and solutions.';

export const siteConfig = {
  name: APP_NAME,
  description: APP_DESCRIPTION,
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:4002', // Default for local dev
  ogImage: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:4002'}/og-marketing.png`, // Placeholder
  links: {
    twitter: 'https://twitter.com/NationalAgHandle', // Placeholder
    contact: '/contact-us',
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
    // creator: '@NationalAgHandle', // Placeholder
  },
  // icons: {
  //   icon: '/favicon.ico',
  //   shortcut: '/favicon-16x16.png',
  //   apple: '/apple-touch-icon.png',
  // },
  // manifest: `${siteConfig.url}/site.webmanifest`,
};
