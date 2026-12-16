'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Calendar,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  MapPin,
  Star,
  Award,
  DollarSign,
  Stethoscope,
} from 'lucide-react';
import { DENTAL_I18N, LangCode } from './mexicaliI18n';
import MexicaliControlsBar from './MexicaliControlsBar';

interface TreatmentOption {
  id: string;
  usdPrice: number;
  usAvgUsd: number;
  brand: string;
  duration: string;
}

const TREATMENTS: TreatmentOption[] = [
  { id: 'implant', usdPrice: 890, usAvgUsd: 3800, brand: 'Straumann® / Nobel Biocare®', duration: '2 visits • 5-Yr Warranty' },
  { id: 'crown', usdPrice: 380, usAvgUsd: 1450, brand: 'CAD/CAM 3D Digital Lab', duration: 'Same day / 48 hrs' },
  { id: 'rootcanal', usdPrice: 260, usAvgUsd: 1150, brand: 'ADA Protocol / 3D CBCT', duration: '1 session (90 min)' },
  { id: 'cleaning', usdPrice: 65, usAvgUsd: 280, brand: 'CBCT Digital + Cavitron', duration: '45 min' },
];

interface MexicaliDentalDemoProps {
  visualMode?: 'boceto' | 'liquid-glass';
  externalLang?: LangCode;
  externalCinematic?: boolean;
  hideControlsBar?: boolean;
}

export default function MexicaliDentalDemo({
  visualMode = 'boceto',
  externalLang,
  externalCinematic,
  hideControlsBar = false,
}: MexicaliDentalDemoProps) {
  const [localLang, setLocalLang] = useState<LangCode>('es');
  const [localCinematic, setLocalCinematic] = useState<boolean>(true);
  const [selectedId, setSelectedId] = useState<string>('implant');
  const [slotIdx, setSlotIdx] = useState<number>(0);
  const [booked, setBooked] = useState<boolean>(false);

  const lang = externalLang ?? localLang;
  const cinematic = externalCinematic ?? localCinematic;
  const t = DENTAL_I18N[lang];
  const isBoceto = visualMode === 'boceto';

  const selected = TREATMENTS.find((item) => item.id === selectedId) ?? TREATMENTS[0];
  const savingsUsd = selected.usAvgUsd - selected.usdPrice;
  const savingsPct = Math.round((savingsUsd / selected.usAvgUsd) * 100);
  const mxnApprox = Math.round(selected.usdPrice * 19.5);

  if (isBoceto) {
    return (
      <div className="p-3 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#09111e] text-slate-900 dark:text-slate-100 border-2 border-dashed border-sky-500/60 dark:border-sky-400/50 font-mono text-xs sm:text-sm space-y-4 shadow-2xl relative overflow-hidden bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]">
        {!hideControlsBar && (
          <MexicaliControlsBar
            lang={lang}
            onLangChange={(next) => {
              setLocalLang(next);
              setBooked(false);
            }}
            cinematic={cinematic}
            onToggleCinematic={() => setLocalCinematic((prev) => !prev)}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-sky-500/30 text-[10px] text-sky-700 dark:text-sky-400">
          <div className="flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            <span>[BOCETO ARQUITECTÓNICO WIREFRAME • MEXICALI DENTAL]</span>
          </div>
          <span className="text-slate-500 dark:text-slate-400">SPEC: GOOGLE_STITCH_V1 • {lang.toUpperCase()}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-sky-500/20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-950/80 border border-sky-500/40 flex items-center justify-center text-sky-700 dark:text-sky-400">
              <Stethoscope className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-sky-800 dark:text-sky-300 text-xs sm:text-sm">
                [HEADER: BAJASMILE_MEXICALI_BINACIONAL]
              </h4>
              <p className="text-[10px] text-slate-600 dark:text-slate-400">{t.borderBadge} • {t.zeroHiddenTitle}</p>
            </div>
          </div>
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-sky-100 dark:bg-sky-950 px-2.5 py-1 rounded border border-sky-500/30">
            ${selected.usdPrice} USD (-{savingsPct}%)
          </span>
        </div>

        <div className="space-y-2">
          <span className="text-[10px] text-sky-700 dark:text-sky-400/80 block">
            {'/// COMPONENT: TRANSPARENT_TREATMENT_PICKER ('}{t.selectTitle}{')'}
          </span>
          {TREATMENTS.map((item) => {
            const active = item.id === selectedId;
            return (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedId(item.id);
                  setBooked(false);
                }}
                className={`p-2.5 rounded-lg border text-xs flex items-center justify-between gap-2 cursor-pointer transition-all ${
                  active
                    ? 'bg-sky-500 text-white dark:text-slate-950 font-bold border-sky-500'
                    : 'bg-white/80 dark:bg-sky-950/40 text-slate-800 dark:text-slate-300 border-dashed border-sky-500/30'
                }`}
              >
                <span>{t.treatments[item.id]} • [{item.brand}]</span>
                <span className="font-bold shrink-0">${item.usdPrice} USD</span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-sky-500/30">
          <div className="text-[10px] text-slate-600 dark:text-slate-400">
            ESTIMADO: ${selected.usdPrice} USD (~${mxnApprox.toLocaleString()} MXN) • {t.slots[slotIdx]}
          </div>
          <button
            type="button"
            onClick={() => setBooked(true)}
            className="py-2 px-3 rounded bg-sky-500 hover:bg-sky-400 text-white dark:text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>{booked ? '[CITA_WHATSAPP_ENVIADA ✓]' : '[CONFIRMAR_CITA_WHATSAPP]'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-3xl p-4 sm:p-6 transition-all duration-500 ${
        cinematic
          ? 'bg-white/75 dark:bg-slate-950/85 backdrop-blur-2xl border border-teal-400/40 shadow-[0_24px_60px_rgba(20,184,166,0.18)]'
          : 'bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/10'
      }`}
    >
      {cinematic && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-teal-400/25 dark:bg-teal-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-20 w-80 h-80 rounded-full bg-cyan-400/25 dark:bg-cyan-500/20 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/70 to-transparent" />
        </div>
      )}

      <div className="relative z-10 space-y-5 text-slate-900 dark:text-slate-100">
        {!hideControlsBar && (
          <MexicaliControlsBar
            lang={lang}
            onLangChange={(next) => {
              setLocalLang(next);
              setBooked(false);
            }}
            cinematic={cinematic}
            onToggleCinematic={() => setLocalCinematic((prev) => !prev)}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-teal-50/90 via-white/90 to-cyan-50/90 dark:from-teal-950/75 dark:via-slate-900/85 dark:to-cyan-950/75 border border-teal-500/25 dark:border-teal-400/30 backdrop-blur-xl">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-teal-500/15 border border-teal-500/30 text-teal-700 dark:text-teal-300 text-[11px] font-bold flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {t.borderBadge}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] font-bold flex items-center gap-1">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                {t.reviewsBadge}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              BajaSmile Dental &amp; Implant Center — Mexicali
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-white/75 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 backdrop-blur-md flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">{t.zeroHiddenTitle}</p>
              <p className="text-[11px] text-slate-600 dark:text-slate-400">{t.zeroHiddenSub}</p>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-white/75 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 backdrop-blur-md flex items-start gap-2.5">
            <Award className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">{t.sterilTitle}</p>
              <p className="text-[11px] text-slate-600 dark:text-slate-400">{t.sterilSub}</p>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-white/75 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 backdrop-blur-md flex items-start gap-2.5">
            <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">{t.aiTitle}</p>
              <p className="text-[11px] text-slate-600 dark:text-slate-400">{t.aiSub}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-cyan-300">
              {t.selectTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {TREATMENTS.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      setBooked(false);
                    }}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer backdrop-blur-md ${
                      active
                        ? 'bg-teal-500/15 dark:bg-teal-500/20 border-teal-500 dark:border-teal-400 shadow-[0_0_20px_rgba(45,212,191,0.2)]'
                        : 'bg-white/80 dark:bg-slate-900/65 border-slate-200 dark:border-white/10 hover:border-teal-400/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {t.treatments[item.id]}
                      </span>
                      <span className="text-sm font-black text-teal-700 dark:text-teal-300 shrink-0">
                        ${item.usdPrice} USD
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">{item.brand}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 p-4 rounded-2xl bg-white/85 dark:bg-slate-950/75 border border-teal-500/30 dark:border-teal-400/30 backdrop-blur-xl flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {t.estimateTitle}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                  {t.saveLabel} {savingsPct}%
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-1">
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{t.usAvg}</span>
                  <span className="line-through">${selected.usAvgUsd.toLocaleString()} USD</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-semibold text-slate-900 dark:text-white">{t.ourPrice}</span>
                  <span className="text-xl font-black text-teal-700 dark:text-teal-300">
                    ${selected.usdPrice.toLocaleString()} USD
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{selected.duration}</span>
                  <span>~${mxnApprox.toLocaleString()} MXN</span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  <Calendar className="w-3.5 h-3.5 inline mr-1 text-cyan-500" />
                  {t.slotLabel}
                </label>
                <select
                  value={slotIdx}
                  onChange={(e) => {
                    setSlotIdx(Number(e.target.value));
                    setBooked(false);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/15 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                >
                  {t.slots.map((s, idx) => (
                    <option key={s} value={idx}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {!booked ? (
              <button
                type="button"
                onClick={() => setBooked(true)}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white dark:text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer shadow-lg shadow-emerald-500/20"
              >
                <MessageCircle className="w-4 h-4" />
                {t.bookBtn} (${selected.usdPrice} USD)
              </button>
            ) : (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs space-y-1">
                <p className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  {t.bookedTitle}
                </p>
                <p className="text-[11px] text-slate-700 dark:text-slate-300">
                  {t.treatments[selected.id]} — {t.slots[slotIdx]}. {t.bookedSub}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200/80 dark:border-white/10">
              <span className="flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-emerald-500" />
                USD / MXN / Zelle / Card
              </span>
              <span>{t.shuttle}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
