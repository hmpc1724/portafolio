'use client';

import React, { useState } from 'react';
import { Bot, CheckCircle2, Layers, MessageCircle, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { Project } from '@/types';

export type DemoTier = 'esencial' | 'pro' | 'escalable';

const TIERS: { id: DemoTier; label: string; price: string; badge: string }[] = [
  { id: 'esencial', label: 'Esencial', price: '$4,900 MXN', badge: '4 Secciones + WhatsApp' },
  { id: 'pro', label: 'Pro', price: '$8,900 MXN', badge: '6 Vistas + Agenda + SEO Maps' },
  { id: 'escalable', label: 'Escalable IA', price: '$14,900 MXN', badge: 'PWA + Agente IA 24/7' },
];

interface DemoTierBarProps {
  projects: Project[];
  activeSlug: string;
  onSelectSlug: (slug: string) => void;
  tier: DemoTier;
  onSelectTier: (tier: DemoTier) => void;
}

/** Barra unificada de selector de nicho y nivel de paquete (Esencial / Pro / Escalable IA). */
export function DemoTierBar({
  projects,
  activeSlug,
  onSelectSlug,
  tier,
  onSelectTier,
}: DemoTierBarProps) {
  const activeTier = TIERS.find((t) => t.id === tier) ?? TIERS[1];

  return (
    <div className="flex flex-col gap-3 p-3.5 rounded-2xl bg-slate-900/80 border border-white/15 backdrop-blur-xl mb-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold text-white">Nicho de muestra:</span>
          <select
            aria-label="Seleccionar nicho de muestra"
            value={activeSlug}
            onChange={(e) => onSelectSlug(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-950/90 border border-white/15 text-xs font-semibold text-sky-300 focus:outline-none focus:border-cyan-400"
          >
            {projects.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.nicheLabel || p.categoryLabel} — {p.title}
              </option>
            ))}
          </select>
        </div>

        <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full">
          {activeTier.price} · {activeTier.badge}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {TIERS.map((t) => {
          const active = t.id === tier;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectTier(t.id)}
              className={`px-3 py-2 rounded-xl text-left transition-all border ${
                active
                  ? 'bg-gradient-to-r from-cyan-500/25 via-sky-500/20 to-indigo-500/25 border-cyan-400/60 text-white shadow-lg shadow-cyan-500/15'
                  : 'bg-slate-950/60 border-white/10 text-slate-400 hover:text-white hover:border-white/25'
              }`}
            >
              <div className="text-xs font-extrabold flex items-center justify-between gap-1">
                <span>{t.label}</span>
                {active && <Sparkles className="w-3 h-3 text-cyan-300 shrink-0" />}
              </div>
              <div className="text-[10px] font-mono opacity-80">{t.price}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Vista compacta de Landing Page (Paquete Esencial) para cualquier nicho. */
export function EsencialLandingPreview({ project }: { project: Project }) {
  return (
    <div className="glass-panel p-5 sm:p-6 space-y-4 border border-cyan-400/25">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
          Vista Paquete Esencial · Landing 4 Secciones
        </span>
        <span className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" /> 1.er año Hosting y Dominio incluido
        </span>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg sm:text-xl font-extrabold text-white">{project.title}</h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{project.description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {(project.features.slice(0, 3)).map((feat, i) => (
          <div key={i} className="p-3 rounded-xl bg-slate-950/60 border border-white/10 text-xs text-slate-200 flex items-start gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
            <span>{feat}</span>
          </div>
        ))}
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
        <span className="text-xs text-slate-400">Diseño Liquid Glass responsivo + SEO base</span>
        <a
          href={`https://wa.me/526221000000?text=${encodeURIComponent(`Hola, me interesa el Paquete Esencial ($4,900 MXN) estilo ${project.title}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs inline-flex items-center gap-1.5 transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          Cotizar por WhatsApp
        </a>
      </div>
    </div>
  );
}

/** Módulo adicional de Agente IA 24/7 y PWA (Paquete Escalable). */
export function EscalableAiPanel({ project }: { project: Project }) {
  const [prompt, setPrompt] = useState('');
  const [reply, setReply] = useState(
    `Hola, soy el Agente IA 24/7 de ${project.title}. Puedo cotizar, agendar citas y registrar leads automáticamente.`
  );

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setReply(
      `Listo: procesé "${prompt.trim()}" para ${project.nicheLabel || project.categoryLabel}, registré el prospecto en tu panel PWA y envié seguimiento automático.`
    );
    setPrompt('');
  };

  return (
    <div className="mt-5 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-indigo-950/70 via-slate-950/80 to-cyan-950/60 border border-indigo-400/35 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-extrabold text-indigo-200">
          <Bot className="w-4 h-4 text-cyan-300" />
          <span>Módulo Escalable: App PWA Autoadministrable + Agente IA 24/7</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 border border-cyan-400/30 inline-flex items-center gap-1">
          <Zap className="w-3 h-3" /> En línea 24/7
        </span>
      </div>

      <p className="text-xs text-slate-200 bg-slate-950/70 border border-white/10 rounded-xl p-3">{reply}</p>

      <form onSubmit={handleSimulate} className="flex gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={`Pregunta algo como cliente de ${project.nicheLabel || project.categoryLabel}...`}
          className="flex-1 px-3 py-2 rounded-xl bg-slate-950/80 border border-white/15 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
        />
        <button
          type="submit"
          className="px-3.5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs transition-all shrink-0"
        >
          Probar IA
        </button>
      </form>
    </div>
  );
}
