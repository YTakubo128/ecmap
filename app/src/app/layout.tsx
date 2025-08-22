'use client'

import './globals.css';
import { Toaster } from 'sonner';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import Provider from './_trpc/provider';
import { usePathname } from "next/navigation"; 

export default function RootLayout({
  children,
}: Readonly<{
    children: React.ReactNode;
}>) {
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;
  const path = usePathname();
  const isTop = path === '/';

  console.log(path);

  return (
    <html lang="jp">
      <head>
        {(googleMapsApiKey && isTop) && (
          <script
            async
            src={`https://maps.googleapis.com/maps/api/js?key=${googleMapsApiKey}&libraries=places`}
          />
        )}
      </head>
      <body>
        <div className="flex min-h-screen flex-col">
          <Header />
          <Provider>
            <Toaster position="bottom-right" richColors />
            <main className="flex-1">{children}</main>
          </Provider>
          <Footer />
        </div>
      </body>
    </html>
  );
}
