'use client';

import React, { useState } from 'react';
import {
  Factory,
  ShieldCheck,
  FileCheck2,
  Send,
  CheckCircle2,
  Package,
  Truck,
  Building2,
} from 'lucide-react';
import { B2B_I18N, LangCode } from './mexicaliI18n';
import MexicaliControlsBar from './MexicaliControlsBar';

interface IndustrialProduct {
  sku: string;
  spec: string;
  unitPriceUsd: number;
  moq: number;
}

const CATALOG: IndustrialProduct[] = [
  { sku: 'BP-ESD-400', spec: 'ISO Class 7 • RoHS • Custom CAD', unitPriceUsd: 2.4, moq: 500 },
  { sku: 'BP-PAL-HT', spec: 'HT Certified • CTPAT Compliant', unitPriceUsd: 18.5, moq: 100 },
  { sku: 'MRO-PPE-90', spec: 'ANSI Z87.1 • Stock Local Palaco', unitPriceUsd: 14.0, moq: 50 },
];

const PARKS = [
  'Corredor Industrial Palaco',
  'Parque Industrial Mexicali (PIMSA)',
  'Parque Industrial El Vigía',
  'Zona Industrial Centinela',
];

interface MexicaliB2BDemoProps {
  visualMode?: 'boceto' | 'liquid-glass';
  externalLang?: LangCode;
  externalCinematic?: boolean;
  hideControlsBar?: boolean;
}

export default function MexicaliB2BDemo({
  visualMode = 'boceto',
  externalLang,
  externalCinematic,
  hideControlsBar = false,
}: MexicaliB2BDemoProps) {
  const [localLang, setLocalLang] = useState<LangCode>('es');
  const [localCinematic, setLocalCinematic] = useState<boolean>(true);
  const [selectedSku, setSelectedSku] = useState<string>('BP-ESD-400');
  const [qty, setQty] = useState<number>(1000);
  const [park, setPark] = useState<string>(PARKS[0]);
  const [rfqSent, setRfqSent] = useState<boolean>(false);

  const lang = externalLang ?? localLang;
  const cinematic = externalCinematic ?? localCinematic;
  const t = B2B_I18N[lang];
  const isBoceto = visualMode === 'boceto';

  const item = CATALOG.find((c) => c.sku === selectedSku) ?? CATALOG[0];
  const estimatedUsd = Math.round(item.unitPriceUsd * qty);

  if (isBoceto) {
    return (
      <div className="p-3 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#09111e] text-slate-900 dark:text-slate-100 border-2 border-dashed border-sky-500/60 dark:border-sky-400/50 font-mono text-xs sm:text-sm space-y-4 shadow-2xl relative overflow-hidden bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]">
        {!hideControlsBar && (
          <MexicaliControlsBar
            lang={lang}
            onLangChange={(next) => {
              setLocalLang(next);
              setRfqSent(false);
            }}
            cinematic={cinematic}
            onToggleCinematic={() => setLocalCinematic((prev) => !prev)}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-sky-500/30 text-[10px] text-sky-700 dark:text-sky-400">
          <div className="flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            <span>[BOCETO ARQUITECTÓNICO WIREFRAME • B2B IMMEX MEXICALI]</span>
          </div>
          <span className="text-slate-500 dark:text-slate-400">SPEC: GOOGLE_STITCH_V1 • {lang.toUpperCase()}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-sky-500/20">
          <div className="flex items-center gap-2">
            <Factory className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <div>
              <h4 className="font-bold text-sky-800 dark:text-sky-300 text-xs sm:text-sm">
                [HEADER: BAJAPAC_MRO_IMMEX_PORTAL]
              </h4>
              <p className="text-[10px] text-slate-600 dark:text-slate-400">
                ISO 9001:2015 • CTPAT • CFDI 4.0 • {park}
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-sky-100 dark:bg-sky-950 px-2.5 py-1 rounded border border-sky-500/30">
            FOB: ${estimatedUsd.toLocaleString()} USD
          </span>
        </div>

        <div className="space-y-2">
          <span className="text-[10px] text-sky-700 dark:text-sky-400/80 block">
            {'/// COMPONENT: TECHNICAL_SKU_SELECTOR ('}{t.catalogTitle}{')'}
          </span>
          {CATALOG.map((prod) => {
            const active = prod.sku === selectedSku;
            return (
              <div
                key={prod.sku}
                onClick={() => {
                  setSelectedSku(prod.sku);
                  setQty(prod.moq * 2);
                  setRfqSent(false);
                }}
                className={`p-2.5 rounded-lg border text-xs flex items-center justify-between gap-2 cursor-pointer transition-all ${
                  active
                    ? 'bg-sky-500 text-white dark:text-slate-950 font-bold border-sky-500'
                    : 'bg-white/80 dark:bg-sky-950/40 text-slate-800 dark:text-slate-300 border-dashed border-sky-500/30'
                }`}
              >
                <span>
                  [{prod.sku}] {t.products[prod.sku]}
                </span>
                <span className="font-bold shrink-0">${prod.unitPriceUsd.toFixed(2)} USD</span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-sky-500/30">
          <div className="text-[11px] text-slate-600 dark:text-slate-400">
            {item.sku} × {qty.toLocaleString()} u. • {park}
          </div>
          <button
            type="button"
            onClick={() => setRfqSent(true)}
            className="py-2 px-3 rounded bg-sky-500 hover:bg-sky-400 text-white dark:text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{rfqSent ? '[RFQ_DISPATCHED ✓]' : '[GENERATE_RFQ_SPEC_SHEET]'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-3xl p-4 sm:p-6 transition-all duration-500 ${
        cinematic
          ? 'bg-white/75 dark:bg-slate-950/85 backdrop-blur-2xl border border-indigo-400/40 shadow-[0_24px_60px_rgba(99,102,241,0.18)]'
          : 'bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/10'
      }`}
    >
      {cinematic && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-indigo-400/25 dark:bg-indigo-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-20 w-80 h-80 rounded-full bg-cyan-400/20 dark:bg-cyan-500/15 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/70 to-transparent" />
        </div>
      )}

      <div className="relative z-10 space-y-5 text-slate-900 dark:text-slate-100">
        {!hideControlsBar && (
          <MexicaliControlsBar
            lang={lang}
            onLangChange={(next) => {
              setLocalLang(next);
              setRfqSent(false);
            }}
            cinematic={cinematic}
            onToggleCinematic={() => setLocalCinematic((prev) => !prev)}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-indigo-50/90 via-white/90 to-cyan-50/90 dark:from-slate-950 dark:via-indigo-950/75 dark:to-slate-900 border border-indigo-500/25 dark:border-indigo-400/30 backdrop-blur-xl">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold flex items-center gap-1">
                <Factory className="w-3 h-3" />
                IMMEX / Maquiladora Supplier • Mexicali
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                ISO 9001:2015 • CTPAT • CFDI 4.0
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              BajaPac &amp; MRO Industrial Supply — B2B Portal
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              {t.catalogTitle}
            </p>
            <div className="space-y-2.5">
              {CATALOG.map((prod) => {
                const active = prod.sku === selectedSku;
                return (
                  <button
                    key={prod.sku}
                    type="button"
                    onClick={() => {
                      setSelectedSku(prod.sku);
                      setQty(prod.moq * 2);
                      setRfqSent(false);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 backdrop-blur-md ${
                      active
                        ? 'bg-indigo-500/15 dark:bg-indigo-500/20 border-indigo-500 dark:border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.2)]'
                        : 'bg-white/80 dark:bg-slate-900/65 border-slate-200 dark:border-white/10 hover:border-indigo-400/50'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Package className="w-4 h-4 text-indigo-500 shrink-0" />
                        <span className="text-xs font-mono text-indigo-600 dark:text-indigo-300">{prod.sku}</span>
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {t.products[prod.sku]}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-2">
                        <FileCheck2 className="w-3.5 h-3.5 text-emerald-500" />
                        {prod.spec} • MOQ: {prod.moq} u.
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-black text-slate-900 dark:text-white">
                        ${prod.unitPriceUsd.toFixed(2)} USD
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">{t.perUnit}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 p-4 rounded-2xl bg-white/85 dark:bg-slate-950/75 border border-indigo-500/30 dark:border-indigo-400/30 backdrop-blur-xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-indigo-500" />
                  {t.rfqTitle}
                </span>
                <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-300">{item.sku}</span>
              </div>

              <div>
                <label className="block text-[11px] text-slate-600 dark:text-slate-400 mb-1">{t.parkLabel}</label>
                <select
                  value={park}
                  onChange={(e) => {
                    setPark(e.target.value);
                    setRfqSent(false);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/15 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                >
                  {PARKS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-700 dark:text-slate-300 mb-1">
                  <span>{t.volumeLabel}</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-300">{qty.toLocaleString()} u.</span>
                </div>
                <input
                  type="range"
                  min={item.moq}
                  max={item.moq * 10}
                  step={item.moq}
                  value={qty}
                  onChange={(e) => {
                    setQty(Number(e.target.value));
                    setRfqSent(false);
                  }}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-emerald-500" />
                  {t.fobLabel}
                </span>
                <span className="text-lg font-black text-emerald-600 dark:text-emerald-300">
                  ${estimatedUsd.toLocaleString()} USD
                </span>
              </div>
            </div>

            {!rfqSent ? (
              <button
                type="button"
                onClick={() => setRfqSent(true)}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer shadow-lg shadow-indigo-500/20"
              >
                <Send className="w-4 h-4" />
                {t.sendBtn}
              </button>
            ) : (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs">
                <p className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  {t.sentTitle}
                </p>
                <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-1">
                  {item.sku} × {qty.toLocaleString()} ({park}) — ${estimatedUsd.toLocaleString()} USD + CFDI 4.0.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
