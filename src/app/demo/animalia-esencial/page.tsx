import type { Metadata } from 'next';
import AnimaliaEsencialPage from '@/components/demos/animalia/AnimaliaEsencialPage';

export const dynamic = 'force-dynamic';

// Vigencia del demo hasta el 31 de diciembre de 2026 a las 23:59:59 (hora de Sonora UTC-7)
const DEMO_EXPIRATION = new Date('2027-01-01T00:00:00-07:00');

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
  // La vigencia se evalúa en cada petición porque esta ruta es dinámica.
  // eslint-disable-next-line react-hooks/purity
  const isExpired = Date.now() >= DEMO_EXPIRATION.getTime();

  if (isExpired) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-white">
        <section className="w-full max-w-md space-y-5 rounded-3xl border border-white/15 bg-white/5 p-8 text-center shadow-2xl backdrop-blur-xl">
          <div className="mx-auto inline-flex rounded-full border border-amber-400/30 bg-amber-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            Demo Expirado
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Esta muestra temporal ha vencido
          </h1>
          <p className="text-sm leading-relaxed text-slate-300">
            La vigencia de este demo interactivo para{' '}
            <strong className="text-white">Animalia Clínica Veterinaria</strong> concluyó el{' '}
            <strong className="text-white">31 de diciembre de 2026</strong>.
          </p>
          <a
            href="https://wa.me/526222259974?text=Hola%20Miguel%2C%20quiero%20reactivar%20o%20contratar%20la%20p%C3%A1gina%20web%20de%20Animalia."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-emerald-400"
          >
            Contactar por WhatsApp para activarla
          </a>
        </section>
      </main>
    );
  }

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
