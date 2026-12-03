import type { Metadata } from 'next';
import AnimaliaEsencialPage from '@/components/demos/animalia/AnimaliaEsencialPage';

export const metadata: Metadata = {
  title: 'Animalia Clínica Veterinaria | Guaymas, Sonora',
  description:
    'Consultas médicas, vacunación, estética canina y farmacia veterinaria en Col. Petrolera, Guaymas. Agenda tu cita fácil por WhatsApp.',
  openGraph: {
    title: 'Animalia Clínica Veterinaria | Guaymas, Sonora',
    description:
      'Cuidado profesional para tu mascota en Col. Petrolera, Guaymas. Consulta, vacunas y estética canina por WhatsApp.',
    type: 'website',
    images: ['/images/animalia-hero.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VeterinaryCare',
  name: 'Animalia Clínica Veterinaria',
  description:
    'Clínica veterinaria en Col. Petrolera, Guaymas: consultas, vacunación, estética canina y farmacia.',
  telephone: '+52-622-173-7148',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'José Martínez Bernal, Col. Petrolera',
    addressLocality: 'Guaymas',
    addressRegion: 'Sonora',
    postalCode: '85420',
    addressCountry: 'MX',
  },
  image: '/images/animalia-hero.jpg',
};

export default function AnimaliaEsencialRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AnimaliaEsencialPage />
    </>
  );
}
