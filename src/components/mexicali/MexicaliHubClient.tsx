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
import MexicaliControlsBar from './MexicaliControlsBar';
import { LangCode } from './mexicaliI18n';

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
    label: '1. Turismo Médico (Multi-Idioma)',
    sublabel: 'Dentistas & Clínicas • Garita / Justo Sierra',
    slug: 'mexicali-dental-binacional',
    ticket: '$18,000 – $28,000 MXN',
    recurring: '+ $1,890 MXN/mes (Agente IA 24/7)',
    painSolved: 'Elimina quejas de costos ocultos, sitios viejos y lentitud al cotizar por WhatsApp en cualquier idioma.',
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
    painSolved: 'Portal multi-idioma (ES/EN/ZH/FR/DE/JA) con certificaciones ISO/CTPAT y cotizador RFQ.',
    icon: Factory,
  },
];

export default function MexicaliHubClient() {
  const [activeTab, setActiveTab] = useState<TabKey>('dental');
  const [visualMode, setVisualMode] = useState<'boceto' | 'liquid-glass'>('boceto');
  const [lang, setLang] = useState<LangCode>('es');
  const [cinematic, setCinematic] = useState<boolean>(true);
  const current = TABS.find((t) => t.key === activeTab) ?? TABS[0];

  return (
    <div className="space-y-6">
      {/* Switch Maestro: Boceto ⇄ Liquid Glass (Igual que Guaymas) */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-slate-900/95 via-slate-950 to-slate-900/95 border border-white/15 backdrop-blur-2xl shadow-xl">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">
            {visualMode === 'boceto' ? '📐 Vista Inicial:' : '💎 Vista Final:'}
          </span>
          <span
            className={`text-xs font-black px-2.5 py-1 rounded-full ${
              visualMode === 'boceto'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                : 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
            }`}
          >
            {visualMode === 'boceto' ? 'Boceto Wireframe (Google Stitch)' : 'Liquid Glass Interactivo'}
          </span>
        </div>
        <div className="flex items-center gap-2 bg-slate-950/80 p-1 rounded-xl border border-white/10">
          <button
            type="button"
            onClick={() => setVisualMode('boceto')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              visualMode === 'boceto'
                ? 'bg-sky-500 text-slate-950 font-black shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ✏️ Modo Boceto
          </button>
          <button
            type="button"
            onClick={() => setVisualMode('liquid-glass')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              visualMode === 'liquid-glass'
                ? 'bg-gradient-to-r from-cyan-400 via-teal-300 to-amber-300 text-slate-950 font-black shadow-lg shadow-cyan-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>💎 Activar Liquid Glass</span>
          </button>
        </div>
      </div>

      {/* Global Controls: Multi-language + Light/Dark + Liquid Glass Cinematográfico */}
      <MexicaliControlsBar
        lang={lang}
        onLangChange={setLang}
        cinematic={cinematic}
        onToggleCinematic={() => setCinematic((prev) => !prev)}
      />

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
                  ? 'glass-panel-elevated border-cyan-500/60 dark:border-cyan-400/60 shadow-[0_0_30px_rgba(6,182,212,0.2)]'
                  : 'glass-panel border-slate-200 dark:border-white/10 hover:border-cyan-400/40'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`p-2 rounded-xl ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-300'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {tab.label}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">{tab.sublabel}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-white/10">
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

      {/* Pain Solved Banner + Link */}
      <div className="glass-panel p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 dark:text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            Solución a área de oportunidad detectada en reseñas de Mexicali
          </span>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{current.painSolved}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={`/demos/${current.slug}.html`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 hover:brightness-110 text-xs font-black text-white shadow-lg transition-all"
          >
            Abrir Demo Completo (Pantalla Completa)
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <Link
            href={`/proyecto/${current.slug}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-white/10 hover:brightness-110 text-xs font-bold text-white transition-all"
          >
            Ficha Completa
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Active Demo */}
      {activeTab === 'dental' && (
        <MexicaliDentalDemo
          visualMode={visualMode}
          externalLang={lang}
          externalCinematic={cinematic}
          hideControlsBar
        />
      )}
      {activeTab === 'taller' && (
        <MexicaliTallerDemo
          visualMode={visualMode}
          externalLang={lang}
          externalCinematic={cinematic}
          hideControlsBar
        />
      )}
      {activeTab === 'b2b' && (
        <MexicaliB2BDemo
          visualMode={visualMode}
          externalLang={lang}
          externalCinematic={cinematic}
          hideControlsBar
        />
      )}

      {/* Mexicali Commercial Summary */}
      <div className="glass-panel p-6 rounded-2xl border border-emerald-400/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4" />
            Estrategia Plaza Mexicali • Meta Marzo 2027
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-200 font-medium">
            Flujo en vivo: <span className="font-bold">Google Stitch → Demo Funcional → 50% Anticipo en Antigravity</span>.
          </p>
          <div className="flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400 pt-1">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Modo Claro / Oscuro + Cinematográfico
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Multi-idioma (ES, EN, 中文, FR, DE, JA)
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Pólizas desde $890 MXN/mes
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
