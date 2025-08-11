import { Inter } from 'next/font/google';
import type { PropsWithChildren } from 'react';
import { baseMetadata } from '../config/metadata';
import { Providers } from './providers';

import '@app/ui/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata = {
  title: 'SaaS Platform',
  description: 'Modern SaaS application platform',
  ...baseMetadata,
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
