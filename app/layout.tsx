import type {Metadata} from 'next';
import './globals.css'; // Global styles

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

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
