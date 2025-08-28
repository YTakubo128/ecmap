'use client';

import './globals.css';
import { Toaster } from 'sonner';
import { Header } from '@/components/layout/header';
import Provider from './_trpc/provider';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head></head>
      <body>
        <div className="flex max-h-screen flex-col overflow-hidden">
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
