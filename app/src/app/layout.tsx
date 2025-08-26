'use client';

import './globals.css';
import { usePathname } from 'next/navigation';
import { Toaster } from 'sonner';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import Provider from './_trpc/provider';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;
  const path = usePathname();
  const isTop = path === '/';

  return (
    <html lang="jp">
      <head></head>
      <body>
        <div className="flex min-h-screen flex-col">
          <Header />
          <Provider>
            <Toaster position="bottom-right" richColors />
            <main className="flex-1">{children}</main>
          </Provider>
        </div>
      </body>
    </html>
  );
}
