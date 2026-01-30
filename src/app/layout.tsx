import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { NuqsAdapter } from 'nuqs/adapters/next/app';

import './globals.css';
import { ReactQueryProvider } from '@/lib/react-query';

export const metadata: Metadata = {
  title: {
    template: '%s | Product Roadmap',
    default: '',
  },
  description: 'Follow the development progress of our entire platform',
};

const interFont = Inter({
  subsets: ['latin'],
});

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en" className={interFont.className}>
      <body className="bg-navy-950 text-navy-50 antialiased">
        <NuqsAdapter>
          <ReactQueryProvider>
            {children}
            {modal}
          </ReactQueryProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
