import { ThemeProvider } from '@app/ui';
import { Toaster } from '@app/ui';
import { AuthProvider } from '@app/utils/auth';
import { ThemeScript } from 'next-app-theme/theme-script';
import type React from 'react';

export function Providers({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ThemeScript />
      <AuthProvider>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </AuthProvider>
    </>
  );
}
