
import type { Metadata } from 'next';
import { Playfair_Display } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Prism 2K27',
  description: 'Welcome to Ebhigna 2027',
  openGraph: {
    title: 'Prism 2K27',
    description: 'Welcome to Ebhigna 2027',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prism 2K27',
    description: 'Welcome to Ebhigna 2027',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={playfair.variable}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
