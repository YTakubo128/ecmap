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
  const path = usePathname();
  const isTop = path === '/';

  return (
    <html lang="ja">
      <head></head>
      <body>
        <div
          className={`flex ${isTop ? 'max-h-screen overflow-hidden' : 'min-h-screen'} flex-col`}
        >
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
