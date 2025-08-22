import './globals.css';
import { Toaster } from 'sonner';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import Provider from './_trpc/provider';

export default function RootLayout({
  children,
}: Readonly<{
    children: React.ReactNode;
}>) {
  return (
    <html lang="jp">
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
