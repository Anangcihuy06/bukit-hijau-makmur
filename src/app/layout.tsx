import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ReduxProvider } from '../store/Provider';
import Header from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Jasa Pembuatan Taman Palembang | CV Bukit Hijau Makmur',
  description: 'Tukang Taman Palembang Terbaik. Jasa Landscape Palembang Profesional, Jasa Hardscape Kolam Koi Palembang. CV Bukit Hijau Makmur menghadirkan keindahan alam di halaman Anda dengan desain premium.',
  keywords: ['Jasa Pembuatan Taman Palembang', 'Tukang Taman Palembang Terbaik', 'Jasa Landscape Palembang Profesional', 'Jasa Hardscape Kolam Koi Palembang', 'CV Bukit Hijau Makmur'],
  metadataBase: new URL('https://bukithijaumakmur.com'),
  openGraph: {
    title: 'Jasa Pembuatan Taman Palembang | CV Bukit Hijau Makmur',
    description: 'Tukang Taman Palembang Terbaik. Jasa Landscape Palembang Profesional.',
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/slider/taman.jpg', width: 800, height: 600, alt: 'CV Bukit Hijau Makmur Showcase' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jasa Pembuatan Taman Palembang | CV Bukit Hijau Makmur',
    description: 'Tukang Taman Palembang Terbaik, Pembuatan Kolam Koi dan Lanskap Modern.',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <head>
        {/* Structured Data JSON-LD LocalBusiness untuk Google Search */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "CV Bukit Hijau Makmur",
              "image": "https://bukithijaumakmur.com/slider/taman.jpg",
              "@id": "https://bukithijaumakmur.com",
              "url": "https://bukithijaumakmur.com",
              "telephone": "+6281369246850",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Palembang",
                "addressRegion": "Sumatera Selatan",
                "addressCountry": "ID"
              },
              "description": "Jasa Pembuatan Taman Palembang Terbaik, melayani landscape, kolam koi, gazebo, dan vertical garden.",
              "priceRange": "$$"
            })
          }}
        />
        {/* Structured Data WebSite untuk Sitelinks Google Search */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "CV Bukit Hijau Makmur",
              "url": "https://bukithijaumakmur.com"
            })
          }}
        />
      </head>
      <body className={inter.className}>
        <ReduxProvider>
          <Header />
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
