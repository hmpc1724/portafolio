import React from 'react';
import Link from 'next/link';
import { ArrowLeft, MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import MexicaliHubClient from '@/components/mexicali/MexicaliHubClient';

export const metadata: Metadata = {
  title: 'Demos Mexicali — Liquid Glass Digital & AI Agency',
  description:
    'Demos interactivos diseñados para Turismo Médico, PyMEs locales e Industria IMMEX B2B en Mexicali, Baja California.',
};

export default function MexicaliPage() {
  return (
    <main className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto z-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al portafolio
      </Link>

      <div className="mb-8 space-y-3">
        <span className="glass-pill inline-flex items-center gap-1.5 text-xs font-bold text-cyan-600 dark:text-cyan-300 border-cyan-400/30">
          <MapPin className="w-3.5 h-3.5" />
          Plaza Frontera • Mexicali, Baja California
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Suite de Demos en Vivo — Mexicali 2027
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
          Tres prototipos interactivos diseñados a partir de reseñas reales de clientes en Mexicali, California y Arizona para demostrar soluciones inmediatas y cerrar ventas en la primera cita.
        </p>
      </div>

      <MexicaliHubClient />
    </main>
  );
}
