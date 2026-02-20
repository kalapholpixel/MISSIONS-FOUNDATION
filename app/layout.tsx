import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'MOUNTAINS FOUNDATION - Changing Lives, One Step at a Time',
  description: 'A non-profit organization dedicated to helping the needy and supporting individuals in achieving meaningful goals through education, business support, and emergency assistance.',
  keywords: 'charity, non-profit, donation, foundation, help, education, business support',
  authors: [{ name: 'MOUNTAINS FOUNDATION' }],
  openGraph: {
    title: 'MOUNTAINS FOUNDATION - Changing Lives, One Step at a Time',
    description: 'A non-profit organization dedicated to helping the needy.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MOUNTAINS FOUNDATION',
    description: 'Changing Lives, One Step at a Time',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href={process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="charset" content="utf-8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          async
          src="https://js.paystack.co/v1/inline.js"
        ></script>
      </head>
      <body>
        <Header />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
