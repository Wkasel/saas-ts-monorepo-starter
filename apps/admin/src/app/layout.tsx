import { AdminSidebar } from '@/components/admin-sidebar';
import { ThemeProvider } from '@app/ui/components/theme-provider';
import { SidebarProvider } from '@app/ui/components/ui/sidebar';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { cookies } from 'next/headers';
import type React from 'react';
import type { PropsWithChildren } from 'react';
import { baseMetadata } from '../config/metadata';
import { Providers } from './providers';

import '@app/ui/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata = baseMetadata;

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get('sidebar:state')?.value !== 'collapsed';

  return (
    <html lang="en" className={inter.variable}>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider defaultOpen={defaultOpen}>
            <div className="flex min-h-screen">
              <AdminSidebar />
              <main className="flex-1">{children}</main>
            </div>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
