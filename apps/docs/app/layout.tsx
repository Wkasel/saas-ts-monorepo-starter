import { Footer, Layout, Navbar } from 'nextra-theme-docs';
import { Head } from 'nextra/components';
import { getPageMap } from 'nextra/page-map';
/* eslint-env node */
import type { ReactNode } from 'react';
import 'nextra-theme-docs/style.css';
import '../globals.css';

export const metadata = {
  title: 'National Ag Finance Docs',
  description: 'Documentation for National Ag Finance',
};

export default async function RootLayout({
  children,
}: { children: ReactNode }) {
  const navbar = (
    <Navbar
      logo={
        <div>
          <b>National Ag Finance</b>{' '}
          <span style={{ opacity: '60%' }}>Developer Documentation</span>
        </div>
      }
      // Remove chat link for now
    />
  );
  const pageMap = await getPageMap();
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head faviconGlyph="✦" />
      <body>
        <Layout
          banner={null}
          navbar={navbar}
          footer={
            <Footer>
              © {new Date().getFullYear()} National Ag Finance, Inc. All Rights
              Reserved.
            </Footer>
          }
          editLink="Edit this page on GitHub"
          docsRepositoryBase="https://github.com/national-ag/national-ag-core/blob/main/apps/docs"
          sidebar={{ defaultMenuCollapseLevel: 1 }}
          pageMap={pageMap}
        >
          {children}
        </Layout>
      </body>
    </html>
  );
}
