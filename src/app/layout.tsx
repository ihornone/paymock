import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import './globals.css';

import { readRuntimeEnv } from '@/shared/config/runtime-env';
import { PreferencesProvider } from '@/shared/config/preferences';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Paymock — Панель керування',
  description: 'Acquiring Mock Service for Multi-Project Integration & Sandbox Testing',
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <html lang="uk" className="dark" suppressHydrationWarning>
      <head>
        <meta
          name="paymock-clerk-publishable-key"
          content={readRuntimeEnv('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY') ?? ''}
        />
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('paymock.theme');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.style.colorScheme='light';}var l=localStorage.getItem('paymock.lang');if(l==='en'||l==='uk')document.documentElement.lang=l;}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/20">
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}
