'use client';

import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Wand2,
  MessageCircle,
  Clock,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import {
  OFFICIAL_AGENCY_PACKAGES,
  OFFICIAL_RECURRING_PLANS,
  PROFILE_INFO,
} from '@/data/projects';

export default function ServicesAndPricingSection() {
  const [selectedPkgId, setSelectedPkgId] = useState<string>('profesional');
  const [selectedRecurringId, setSelectedRecurringId] = useState<string>('ninguno');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const tierParam = new URLSearchParams(window.location.search).get('tier');
    if (tierParam && OFFICIAL_AGENCY_PACKAGES.some((p) => p.id === tierParam)) {
      setSelectedPkgId(tierParam);
    }
  }, []);

  const formatMxn = (val: number) =>
    new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0,
    }).format(val);

  const selectedPkg =
    OFFICIAL_AGENCY_PACKAGES.find((p) => p.id === selectedPkgId) || OFFICIAL_AGENCY_PACKAGES[1];
  const selectedRec = OFFICIAL_RECURRING_PLANS.find((r) => r.id === selectedRecurringId);

  const buildWhatsAppQuoteUrl = (pkgName: string, priceMxn: number, depositMxn: number) => {
    const recurringText = selectedRec
      ? ` También me interesa ${selectedRec.name} (${formatMxn(selectedRec.priceMxn)} / ${selectedRec.period}).`
      : ' Por ahora no deseo contratar una póliza mensual adicional.';
    const text = `Hola, vi tu portafolio y quiero solicitar información del *${pkgName}* (${formatMxn(priceMxn)} MXN; anticipo estimado del 50%: ${formatMxn(depositMxn)} MXN).${recurringText} Quiero confirmar el alcance y el método de pago por WhatsApp.`;
    return `${PROFILE_INFO.whatsappUrl.split('?')[0]}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="paquetes"
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="glass-pill mb-4 text-sky-600 dark:text-sky-300 border-sky-400/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Paquetes &amp; Pólizas Oficiales</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Precios claros,{' '}
          <span className="text-gradient-liquid">alcance definido</span>
        </h2>
        <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Todos los paquetes incluyen <strong>el primer año de hosting, dominio y SSL dentro del precio publicado</strong>. Inicias con el{' '}
          <strong>50% de anticipo</strong> y liquidas al recibir el proyecto terminado.
        </p>
      </div>

      {/* 3 Main Packages Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
        {OFFICIAL_AGENCY_PACKAGES.map((pkg) => {
          const isSelected = selectedPkgId === pkg.id;
          return (
            <div
              key={pkg.id}
              onClick={() => setSelectedPkgId(pkg.id)}
              className={`cursor-pointer rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all relative ${
                pkg.highlighted
                  ? 'glass-panel-elevated border-2 border-sky-400/70 shadow-xl'
                  : 'glass-panel-interactive'
              } ${isSelected ? 'ring-2 ring-indigo-500' : ''}`}
            >
              {pkg.highlighted && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md whitespace-nowrap">
                  Paquete recomendado
                </span>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    {pkg.name}
                  </span>
                  <span className="glass-pill text-[11px] font-mono text-slate-600 dark:text-slate-300 py-0.5 px-2.5">
                    <Clock className="w-3 h-3 text-sky-400" />
                    {pkg.deliveryTime}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">
                  {pkg.subtitle}
                </h3>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {formatMxn(pkg.priceMxn)}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">MXN / pago único</span>
                </div>

                <div className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-950/90 border border-emerald-400/50 text-[11px] font-bold text-emerald-200 shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Inicia con 50% de anticipo: {formatMxn(pkg.depositMxn)} MXN
                </div>

                {pkg.continuityNote && (
                  <div className="mt-2 px-2.5 py-1 rounded-lg bg-slate-900/5 dark:bg-white/[0.05] border border-slate-300/60 dark:border-white/10 text-[10px] text-sky-700 dark:text-cyan-200 font-medium">
                    {pkg.continuityNote}
                  </div>
                )}

                <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pkg.description}
                </p>

                <ul className="mt-5 space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-500 dark:text-sky-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/50 dark:border-white/10 flex flex-col gap-2">
                <a
                  href={`${
                    typeof window !== 'undefined' && window.location.hostname === 'localhost'
                      ? 'http://localhost:3240'
                      : 'https://agencia-liquid-glass.agencia-liquid-glass.workers.dev'
                  }/?inbound=1&name=${encodeURIComponent(
                    `Prospecto ${pkg.name}`
                  )}&tier=${pkg.id}&message=${encodeURIComponent(
                    `Seleccionó ${pkg.name} ($${pkg.priceMxn} MXN) desde el Portafolio Oficial`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    pkg.highlighted
                      ? 'bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 text-white shadow-lg shadow-sky-500/25 hover:scale-[1.01]'
                      : 'glass-panel text-slate-900 dark:text-white hover:border-sky-400/50'
                  }`}
                >
                  <Wand2 className="w-4 h-4" />
                  <span>Solicitar Demo — HP Digital &amp; AI Agency</span>
                </a>
                <a
                  href={buildWhatsAppQuoteUrl(pkg.name, pkg.priceMxn, pkg.depositMxn)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Pedir por WhatsApp ({pkg.name})</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recurring Maintenance, SEO & Ads Plans */}
      <div className="mt-12 glass-panel p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Separación Clara: Desarrollo • Mantenimiento • Publicidad
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              Renovación Anual, Pólizas de Crecimiento y Tráfico Digital
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Elige si prefieres únicamente renovar tu hosting/dominio cada año o contar con nuestro equipo mes a mes para actualizar promos, posicionar en Google Maps y operar tu IA.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[{ id: 'ninguno', name: 'Sin póliza mensual', priceMxn: 0, period: 'sin cargo recurrente', badge: 'Opcional', description: 'Contrata únicamente el desarrollo inicial. Puedes añadir mantenimiento o servicios recurrentes más adelante.', features: ['Sin mensualidad adicional', 'Servicios recurrentes solo si los solicitas'] }, ...OFFICIAL_RECURRING_PLANS].map((plan) => {
            const isActive = selectedRecurringId === plan.id;
            return (
              <div
                key={plan.id}
                onClick={() => setSelectedRecurringId(plan.id)}
                className={`cursor-pointer rounded-xl p-4 transition-all border ${
                  isActive
                    ? 'glass-panel-elevated border-emerald-400/70 ring-1 ring-emerald-400/50'
                    : 'glass-panel border-slate-200/60 dark:border-white/10 hover:border-emerald-400/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                    {plan.badge}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{plan.name}</h4>
                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-gradient-liquid">
                    {formatMxn(plan.priceMxn)}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    / {plan.period}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {plan.description}
                </p>
                <ul className="mt-3 space-y-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Beneficio de Arranque + Reglas Claras */}
        <div className="mt-6 rounded-2xl p-4 sm:p-5 bg-emerald-500/10 border border-emerald-500/25 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="space-y-1">
            <div className="font-extrabold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider text-[11px]">
              Beneficio de Arranque (Día 1) + Reglas Claras de Alcance
            </div>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
              Activa tu póliza mensual desde el arranque y obtén{' '}
              <strong>entrega prioritaria + 1.er mes de optimización SEO/IA bonificado</strong>. Sin plazos forzosos: ajustes menores en 24–48 h hábiles; nuevas vistas, rediseños o integraciones externas se cotizan aparte.
            </p>
          </div>
          <span className="shrink-0 px-3 py-1.5 rounded-xl bg-slate-900/5 dark:bg-white/10 border border-slate-300/60 dark:border-white/15 font-mono text-[11px] text-sky-700 dark:text-cyan-200 font-bold text-center">
            Cancela con 10 días de aviso
          </span>
        </div>

        {/* Summary Bar */}
        <div className="mt-6 pt-5 border-t border-slate-200/60 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
            Selección actual: <strong>{selectedPkg.name} ({formatMxn(selectedPkg.priceMxn)} MXN)</strong> +{' '}
            <strong className="text-emerald-600 dark:text-emerald-400">
              {selectedRec ? `${selectedRec.name} (${formatMxn(selectedRec.priceMxn)} / ${selectedRec.period})` : 'Sin póliza mensual adicional'}
            </strong>
          </div>
          <a
            href={buildWhatsAppQuoteUrl(selectedPkg.name, selectedPkg.priceMxn, selectedPkg.depositMxn)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-md transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Solicitar mi Boceto Gratis por WhatsApp →</span>
          </a>
        </div>
      </div>

      {/* CONTRATACIÓN Y PAGO POR WHATSAPP */}
      <div id="modo-pago" className="mt-10 glass-panel-elevated p-6 sm:p-8 border border-emerald-400/30 space-y-4">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold uppercase tracking-wider">
          <MessageCircle className="w-4 h-4" />
          <span>Contratación y pagos por WhatsApp</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
          Confirma el importe y solicita los datos de pago en privado
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
          Después de aprobar la propuesta, confirma por WhatsApp el paquete, el anticipo y los datos bancarios vigentes.
          No publicamos CLABE ni datos de cuenta en esta página. No realices transferencias hasta confirmar los datos directamente.
        </p>
        <a
          href={buildWhatsAppQuoteUrl(selectedPkg.name, selectedPkg.priceMxn, selectedPkg.depositMxn)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 px-5 py-3 text-slate-950 font-extrabold text-xs transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          Confirmar paquete y pago por WhatsApp
        </a>
      </div>
    </section>
  );
}
