import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Clock,
  HeartHandshake,
  MapPin,
  MessageCircle,
  PawPrint,
  Pill,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from 'lucide-react';
import { CLINIC_WHATSAPP, CLINIC_WHATSAPP_WA } from './initialData';

interface ServiceItem {
  title: string;
  description: string;
  whatsappText: string;
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
}

const SERVICES: ServiceItem[] = [
  {
    title: 'Consulta Médica General',
    description:
      'Revisión completa, diagnóstico oportuno y seguimiento cercano para perros y gatos en cada etapa.',
    whatsappText: 'Hola Animalia, me gustaría agendar una consulta médica para mi mascota.',
    icon: Stethoscope,
    accentClass: 'bg-teal-500/15 text-teal-700 border-teal-200',
  },
  {
    title: 'Vacunación y Desparasitación',
    description:
      'Esquemas completos para cachorros y refuerzos anuales con vacunas certificadas y cartilla al día.',
    whatsappText: 'Hola Animalia, quiero cotizar o agendar vacunas / desparasitación.',
    icon: ShieldCheck,
    accentClass: 'bg-emerald-500/15 text-emerald-700 border-emerald-200',
  },
  {
    title: 'Baño y Estética Canina',
    description:
      'Baño medicado o estético, corte de pelo, limpieza de oídos y corte de uñas en ambiente tranquilo.',
    whatsappText: 'Hola Animalia, quiero apartar cita para baño / estética de mi mascota.',
    icon: Scissors,
    accentClass: 'bg-amber-500/15 text-amber-700 border-amber-200',
  },
  {
    title: 'Farmacia y Pet Shop',
    description:
      'Medicamentos veterinarios, alimento especializado, correas, collares y accesorios seleccionados.',
    whatsappText: 'Hola Animalia, quiero preguntar por disponibilidad en farmacia / tienda.',
    icon: Pill,
    accentClass: 'bg-sky-500/15 text-sky-700 border-sky-200',
  },
];

const CLINIC_SPACES = [
  {
    src: '/images/animalia/clinica-recepcion.png',
    alt: 'Recepción de Animalia Clínica Veterinaria en Guaymas',
    title: 'Recepción y Consultorio',
    caption: 'Espacio limpio, climatizado y pensado para reducir el estrés de tu mascota.',
  },
  {
    src: '/images/animalia/farmacia-estantes.png',
    alt: 'Farmacia veterinaria y vacunas en Animalia',
    title: 'Farmacia Especializada',
    caption: 'Medicamentos, desparasitantes y suplementos con asesoría médica directa.',
  },
  {
    src: '/images/animalia/petshop-accesorios.png',
    alt: 'Accesorios, collares y juguetes en Animalia Pet Shop',
    title: 'Accesorios y Cuidado',
    caption: 'Todo lo esencial para el paseo, descanso y bienestar diario en casa.',
  },
];

const CLIENT_REVIEWS = [
  {
    author: 'Laura M.',
    pet: 'Mamá de Max (Golden)',
    quote:
      'Excelente trato desde que entras. Nos explicaron cada vacuna con mucha paciencia y Max salió feliz de su baño.',
  },
  {
    author: 'Carlos R.',
    pet: 'Papá de Luna (Gata)',
    quote:
      'Muy limpio todo y súper atentos por WhatsApp. Resolvieron la urgencia de nuestra gatita el mismo día.',
  },
  {
    author: 'Sofía G.',
    pet: 'Mamá de Toby (Schnauzer)',
    quote:
      'La mejor clínica en Col. Petrolera. Precios justos, buen surtido en farmacia y siempre puntuales con la cita.',
  },
];

function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_WHATSAPP_WA}?text=${encodeURIComponent(message)}`;
}

export default function AnimaliaEsencialPage() {
  const mainWaUrl = buildWhatsAppUrl(
    'Hola Animalia, vi su página web y me gustaría agendar una cita para mi mascota.'
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-teal-50/30 to-white text-slate-900">
      {/* Navegación superior limpia */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
        >
          <a href="#inicio" className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/animalia/logo.png"
              alt="Logo Animalia Clínica Veterinaria"
              width={44}
              height={44}
              className="h-10 w-auto object-contain"
            />
            <div className="leading-tight">
              <span className="block text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
                ANIMALIA
              </span>
              <span className="block text-[11px] font-medium text-teal-700">
                Clínica Veterinaria · Guaymas
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
            <a href="#servicios" className="transition hover:text-teal-700">
              Servicios
            </a>
            <a href="#clinica" className="transition hover:text-teal-700">
              Conócenos
            </a>
            <a href="#ubicacion" className="transition hover:text-teal-700">
              Ubicación
            </a>
          </div>

          <a
            href={mainWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-md transition hover:bg-emerald-700 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Agendar Cita</span>
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-8 sm:px-6 sm:py-12">
        {/* SECCIÓN 1: HERO DE PRESENTACIÓN Y CONTACTO DIRECTO */}
        <section
          id="inicio"
          className="relative overflow-hidden rounded-3xl border border-white/40 bg-slate-900 p-6 text-white shadow-2xl sm:p-10"
        >
          <video
            src="/videos/animalia-hero.mp4"
            poster="/images/animalia-hero.jpg"
            width={1280}
            height={720}
            autoPlay
            muted
            loop
            playsInline
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-teal-950/85 via-slate-900/80 to-emerald-950/90" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>5.0 ★ en Google · Col. Petrolera, Guaymas</span>
              </div>

              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                Cuidado médico y cariño real para tu mascota en{' '}
                <span className="text-emerald-300">Animalia</span>.
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Consultas, vacunación, baño estético y farmacia veterinaria en un solo lugar.
                Atención clara, trato humano y citas rápidas directo por WhatsApp.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={mainWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  Agendar por WhatsApp ({CLINIC_WHATSAPP})
                </a>
                <a
                  href="#servicios"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  Ver servicios
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-lg lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/15 bg-slate-950">
                <video
                  src="/videos/animalia-hero.mp4"
                  poster="/images/animalia-hero.jpg"
                  width={640}
                  height={360}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="aspect-video w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-slate-200">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <PawPrint className="h-3.5 w-3.5 text-emerald-300" />
                  Perros y Gatos
                </span>
                <span className="text-emerald-300 font-semibold">Atención en Col. Petrolera</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2: SERVICIOS ESENCIALES */}
        <section id="servicios" className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
              <HeartHandshake className="h-4 w-4" />
              Nuestros Servicios
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Todo lo que tu mascota necesita, sin complicaciones
            </h2>
            <p className="text-sm text-slate-600 sm:text-base">
              Elige el servicio que buscas y mándanos mensaje directo para confirmar horario.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/80 p-5 shadow-sm backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${service.accentClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{service.description}</p>
                  </div>

                  <a
                    href={buildWhatsAppUrl(service.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100"
                  >
                    <span>Consultar por WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECCIÓN 3: CONOCE LA CLÍNICA Y CONFIANZA */}
        <section id="clinica" className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
                <Sparkles className="h-4 w-4" />
                Instalaciones y Trato
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Conoce Animalia antes de visitarnos
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-900">
              <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
              <span>Calificación 5.0 estrellas de clientes en Guaymas</span>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {CLINIC_SPACES.map((space) => (
              <article
                key={space.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={space.src}
                  alt={space.alt}
                  width={640}
                  height={420}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="space-y-1.5 p-4">
                  <h3 className="text-base font-bold text-slate-900">{space.title}</h3>
                  <p className="text-sm text-slate-600">{space.caption}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Reseñas de clientes integradas dentro de la misma sección */}
          <div className="grid gap-4 pt-2 md:grid-cols-3">
            {CLIENT_REVIEWS.map((review) => (
              <article
                key={review.author}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-sm"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 de 5 estrellas">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700">“{review.quote}”</p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs">
                  <p className="font-bold text-slate-900">{review.author}</p>
                  <p className="text-slate-500">{review.pet}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECCIÓN 4: UBICACIÓN, HORARIOS Y CIERRE */}
        <section
          id="ubicacion"
          className="grid gap-6 rounded-3xl border border-teal-200/80 bg-gradient-to-br from-teal-50 via-white to-emerald-50 p-6 shadow-sm sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="space-y-4 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
              <MapPin className="h-4 w-4" />
              Visítanos en Guaymas
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              ¿Listo para agendar la visita de tu mascota?
            </h2>
            <p className="text-sm text-slate-600 sm:text-base">
              Nos encontramos en <strong>Col. Petrolera (José Martínez Bernal), Guaymas, Sonora</strong>.
              Escríbenos para apartar tu lugar sin esperar en fila.
            </p>

            <div className="grid gap-3 pt-1 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-slate-900">Horarios de Atención</p>
                  <p className="text-slate-600">Lun a Sáb: 9:00 AM – 6:30 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-slate-900">Zona</p>
                  <p className="text-slate-600">Col. Petrolera, C.P. 85420, Guaymas</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
            <p className="text-sm font-bold text-slate-900">Contacto Directo</p>
            <p className="text-xs text-slate-600">
              Atención rápida para dudas, citas de consulta, vacunas o estética canina.
            </p>
            <a
              href={mainWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar WhatsApp ({CLINIC_WHATSAPP})
            </a>
            <a
              href="https://maps.google.com/?q=Animalia+Clinica+Veterinaria+Col+Petrolera+Guaymas+Sonora"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              <MapPin className="h-4 w-4 text-teal-700" />
              Abrir ubicación en Google Maps
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/80 py-6 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} Animalia Clínica Veterinaria · Col. Petrolera, Guaymas,
            Sonora.
          </p>
          <p className="flex items-center gap-2">
            <span>Demo Paquete Esencial (Escalable)</span>
            <span>·</span>
            <Link
              href="/demo/animalia"
              className="font-semibold text-teal-700 underline-offset-2 hover:underline"
            >
              Ver versión completa con Tienda e IA
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
