import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/Navbar';
import LiquidBackground from '@/components/LiquidBackground';
import Footer from '@/components/Footer';
import WhatsAppFloatingWidget from '@/components/WhatsAppFloatingWidget';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://portafolio.agencia-liquid-glass.workers.dev');

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  title: 'Héctor Palomares | Desarrollador Full Stack & UI',
  description:
    'Portafolio de Héctor Palomares: interfaces Liquid Glass con Next.js, React y TypeScript, más proyectos de Análisis de Datos (SQL, Python, BI). 24 proyectos y demos interactivos.',
  keywords: [
    'portafolio web',
    'diseñador web',
    'desarrollador full stack',
    'Next.js',
    'React',
    'TypeScript',
    'glassmorphism',
    'liquid glass UI',
    'freelance',
  ],
  openGraph: {
    title: 'Hector Palomares — Liquid Glass Portfolio',
    description: 'Experiencias web de cristal líquido, alto rendimiento y código limpio.',
    type: 'website',
    url: SITE_URL,
    siteName: 'Hector Palomares — Liquid Glass Portfolio',
    locale: 'es_MX',
    images: [{ url: '/hp-logo-holo.jpg', width: 1200, height: 630, alt: 'Hector Palomares — Liquid Glass Portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hector Palomares — Liquid Glass Portfolio',
    description: 'Experiencias web de cristal líquido, alto rendimiento y código limpio.',
    images: ['/hp-logo-holo.jpg'],
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'LocalBusiness',
                  name: 'Liquid Glass Digital & AI Agency — Héctor Palomares',
                  url: SITE_URL,
                  telephone: '+526222259974',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Guaymas',
                    addressRegion: 'Sonora',
                    addressCountry: 'MX',
                  },
                },
                {
                  '@type': 'Service',
                  name: 'Diseño UI/UX Liquid Glass y Desarrollo Full Stack',
                  serviceType: 'Sitios Web, PWA y Agentes IA',
                  areaServed: 'Guaymas, San Carlos, Sonora, México',
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ThemeProvider>
          <LiquidBackground />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <WhatsAppFloatingWidget />
        </ThemeProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}`,
          }}
        />
      </body>
    </html>
  );
}
