'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Stethoscope,
  Wrench,
  Factory,
  Sparkles,
  ExternalLink,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import MexicaliDentalDemo from './MexicaliDentalDemo';
import MexicaliTallerDemo from './MexicaliTallerDemo';
import MexicaliB2BDemo from './MexicaliB2BDemo';

type TabKey = 'dental' | 'taller' | 'b2b';

const TABS: {
  key: TabKey;
  label: string;
  sublabel: string;
  slug: string;
  ticket: string;
  recurring: string;
  painSolved: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    key: 'dental',
    label: '1. Turismo Médico (ES/EN)',
    sublabel: 'Dentistas & Clínicas • Garita / Justo Sierra',
    slug: 'mexicali-dental-binacional',
    ticket: '$18,000 – $28,000 MXN',
    recurring: '+ $1,890 MXN/mes (Agente IA 24/7)',
    painSolved: 'Elimina quejas de costos ocultos, sitios viejos y lentitud al cotizar por WhatsApp desde CA/AZ.',
    icon: Stethoscope,
  },
  {
    key: 'taller',
    label: '2. PyMEs & Talleres',
    sublabel: 'Servicios Locales • Blvd. Lázaro Cárdenas',
    slug: 'mexicali-taller-confianza',
    ticket: '$4,900 – $8,900 MXN',
    recurring: '+ $890 MXN/mes (SEO Google Maps)',
    painSolved: 'Resuelve la desconfianza en reseñas con seguimiento por folio, foto de diagnóstico y precio claro.',
    icon: Wrench,
  },
  {
    key: 'b2b',
    label: '3. Industria IMMEX & B2B',
    sublabel: 'Maquiladoras & Proveedores • Palaco / PIMSA',
    slug: 'mexicali-b2b-industrial',
    ticket: '$22,000 – $45,000 MXN',
    recurring: '+ Apps a la medida $50,000+ MXN',
    painSolved: 'Portal bilingüe ES/EN con certificaciones ISO/CTPAT visibles y cotizador RFQ por parque industrial.',
    icon: Factory,
  },
];

export default function MexicaliHubClient() {
  const [activeTab, setActiveTab] = useState<TabKey>('dental');
  const current = TABS.find((t) => t.key === activeTab) ?? TABS[0];

  return (
    <div className="space-y-8">
      {/* Niche Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                active
                  ? 'glass-panel-elevated border-cyan-400/60 shadow-[0_0_30px_rgba(6,182,212,0.2)]'
                  : 'glass-panel border-white/10 hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`p-2 rounded-xl ${
                      active ? 'bg-cyan-500/20 text-cyan-300' : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {tab.label}
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{tab.sublabel}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/50 dark:border-white/10">
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-300">
                  {tab.ticket}
                </span>
                <span className="text-[11px] text-sky-600 dark:text-sky-300 font-semibold">
                  {tab.recurring}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Demo Container */}
      <div className="glass-panel-elevated p-5 sm:p-7 rounded-3xl border border-cyan-400/35 bg-slate-950/90 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300">
              <Sparkles className="w-3.5 h-3.5" />
              Solución a área de oportunidad detectada en reseñas de Mexicali
            </span>
            <p className="text-xs sm:text-sm text-slate-300">{current.painSolved}</p>
          </div>
          <Link
            href={`/proyecto/${current.slug}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-all shrink-0"
          >
            Ficha Completa
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {activeTab === 'dental' && <MexicaliDentalDemo />}
        {activeTab === 'taller' && <MexicaliTallerDemo />}
        {activeTab === 'b2b' && <MexicaliB2BDemo />}
      </div>

      {/* Mexicali Commercial Summary */}
      <div className="glass-panel p-6 rounded-2xl border border-emerald-400/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-500 dark:text-emerald-300 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4" />
            Estrategia Plaza Mexicali • Meta Marzo 2027
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-200 font-medium">
            Flujo en vivo: <span className="font-bold">Google Stitch → Demo Funcional → 50% Anticipo en Antigravity</span>.
          </p>
          <div className="flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400 pt-1">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Bilingüe ES/EN listo
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Agente IA WhatsApp 24/7
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Pólizas desde $890 MXN/mes
            </span>
          </div>
        </div>
        <Link
          href="/#contacto"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs font-bold shadow-lg hover:brightness-110 transition-all shrink-0"
        >
          Cotizar Propuesta Mexicali
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
