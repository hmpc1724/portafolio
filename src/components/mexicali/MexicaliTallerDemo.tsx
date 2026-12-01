'use client';

import React, { useState } from 'react';
import {
  Wrench,
  CheckCircle2,
  Camera,
  MessageCircle,
  ShieldCheck,
  Clock,
  Search,
  Star,
  MapPin,
  FileText,
} from 'lucide-react';
import { LangCode, TALLER_I18N } from './mexicaliI18n';
import MexicaliControlsBar from './MexicaliControlsBar';

interface VehicleTicket {
  folio: string;
  vehicle: string;
  plate: string;
  service: string;
  stage: number;
  laborMxn: number;
  partsMxn: number;
  warranty: string;
  photoNote: string;
  eta: string;
}

const TICKETS: VehicleTicket[] = [
  {
    folio: 'MXL-408',
    vehicle: 'Honda CR-V 2021',
    plate: 'BHC-408-A',
    service: 'Cambio de Balatas Cerámicas + Rectificado',
    stage: 2,
    laborMxn: 850,
    partsMxn: 1950,
    warranty: '6 meses o 10,000 km por escrito',
    photoNote: 'Foto enviada por WhatsApp: grosor de balata vieja en 2mm vs nueva Akebono.',
    eta: 'Hoy 4:30 PM',
  },
  {
    folio: 'MXL-512',
    vehicle: 'Ford F-150 2019',
    plate: 'ZKY-512-C',
    service: 'Afinación Mayor + Servicio A/C (Calor 45°C)',
    stage: 3,
    laborMxn: 1200,
    partsMxn: 2650,
    warranty: '6 meses en mano de obra y compresor',
    photoNote: 'Escáner OBD-II limpio (0 códigos) y lectura de A/C en 7°C en cabina.',
    eta: '¡Listo para recoger!',
  },
];

interface MexicaliTallerDemoProps {
  visualMode?: 'boceto' | 'liquid-glass';
  externalLang?: LangCode;
  externalCinematic?: boolean;
  hideControlsBar?: boolean;
}

export default function MexicaliTallerDemo({
  visualMode = 'boceto',
  externalLang,
  externalCinematic,
  hideControlsBar = false,
}: MexicaliTallerDemoProps) {
  const [localLang, setLocalLang] = useState<LangCode>('es');
  const [localCinematic, setLocalCinematic] = useState<boolean>(true);
  const [selectedFolio, setSelectedFolio] = useState<string>('MXL-408');
  const [selectedService, setSelectedService] = useState<string>('Revisión Frenos & Suspensión ($350 MXN)');
  const [bookingSent, setBookingSent] = useState<boolean>(false);

  const lang = externalLang ?? localLang;
  const cinematic = externalCinematic ?? localCinematic;
  const t = TALLER_I18N[lang];
  const isBoceto = visualMode === 'boceto';

  const ticket = TICKETS.find((item) => item.folio === selectedFolio) ?? TICKETS[0];
  const totalMxn = ticket.laborMxn + ticket.partsMxn;

  if (isBoceto) {
    return (
      <div className="p-3 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#09111e] text-slate-900 dark:text-slate-100 border-2 border-dashed border-sky-500/60 dark:border-sky-400/50 font-mono text-xs sm:text-sm space-y-4 shadow-2xl relative overflow-hidden bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]">
        {!hideControlsBar && (
          <MexicaliControlsBar
            lang={lang}
            onLangChange={(next) => {
              setLocalLang(next);
              setBookingSent(false);
            }}
            cinematic={cinematic}
            onToggleCinematic={() => setLocalCinematic((prev) => !prev)}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-sky-500/30 text-[10px] text-sky-700 dark:text-sky-400">
          <div className="flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            <span>[BOCETO ARQUITECTÓNICO WIREFRAME • TALLER MEXICALI]</span>
          </div>
          <span className="text-slate-500 dark:text-slate-400">SPEC: GOOGLE_STITCH_V1 • {lang.toUpperCase()}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-sky-500/20">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <div>
              <h4 className="font-bold text-sky-800 dark:text-sky-300 text-xs sm:text-sm">
                [HEADER: AUTODIAGNÓSTICO_CACHANILLA]
              </h4>
              <p className="text-[10px] text-slate-600 dark:text-slate-400">
                {t.liveTracking} {ticket.folio} ({ticket.vehicle})
              </p>
            </div>
          </div>
          <div className="flex gap-1.5">
            {TICKETS.map((tk) => (
              <button
                key={tk.folio}
                type="button"
                onClick={() => setSelectedFolio(tk.folio)}
                className={`px-2 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                  selectedFolio === tk.folio
                    ? 'bg-sky-500 text-white dark:text-slate-950 border-sky-500'
                    : 'bg-white/80 dark:bg-sky-950/60 text-slate-700 dark:text-sky-300 border-sky-500/30'
                }`}
              >
                {tk.folio}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-[10px] text-sky-700 dark:text-sky-400/80 block">
            /// COMPONENT: FOLIO_LIVE_TRACKER &amp; PHOTO_EVIDENCE
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {t.stages.map((st, idx) => (
              <div
                key={st}
                className={`p-2 rounded border text-[11px] ${
                  idx <= ticket.stage
                    ? 'bg-sky-500/20 border-sky-500 text-sky-900 dark:text-sky-200 font-bold'
                    : 'bg-white/60 dark:bg-sky-950/30 border-dashed border-sky-500/30 text-slate-500'
                }`}
              >
                [{idx <= ticket.stage ? 'OK' : '..'}] {st}
              </div>
            ))}
          </div>
          <div className="p-2.5 rounded border border-dashed border-sky-500/40 bg-white/70 dark:bg-sky-950/30 text-[11px]">
            [EVIDENCIA_WHATSAPP]: {ticket.photoNote}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-sky-500/30">
          <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
            {t.total} ${totalMxn.toLocaleString()} MXN ({ticket.warranty})
          </div>
          <button
            type="button"
            onClick={() => setBookingSent(true)}
            className="py-2 px-3 rounded bg-sky-500 hover:bg-sky-400 text-white dark:text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{bookingSent ? '[PRE_FOLIO_ENVIADO ✓]' : '[SOLICITAR_FOLIO_WHATSAPP]'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-3xl p-4 sm:p-6 transition-all duration-500 ${
        cinematic
          ? 'bg-white/75 dark:bg-slate-950/85 backdrop-blur-2xl border border-sky-400/40 shadow-[0_24px_60px_rgba(14,165,233,0.18)]'
          : 'bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/10'
      }`}
    >
      {cinematic && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-sky-400/25 dark:bg-sky-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-20 w-80 h-80 rounded-full bg-amber-400/20 dark:bg-amber-500/15 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/70 to-transparent" />
        </div>
      )}

      <div className="relative z-10 space-y-5 text-slate-900 dark:text-slate-100">
        {!hideControlsBar && (
          <MexicaliControlsBar
            lang={lang}
            onLangChange={(next) => {
              setLocalLang(next);
              setBookingSent(false);
            }}
            cinematic={cinematic}
            onToggleCinematic={() => setLocalCinematic((prev) => !prev)}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-sky-50/90 via-white/90 to-amber-50/90 dark:from-slate-900 dark:via-sky-950/70 dark:to-slate-900 border border-sky-500/25 dark:border-sky-400/30 backdrop-blur-xl">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-700 dark:text-sky-300 text-[11px] font-bold flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                Blvd. Lázaro Cárdenas • Mexicali, B.C.
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] font-bold flex items-center gap-1">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                {t.mapsBadge}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-600 dark:text-slate-400 font-semibold">{t.tryFolio}</span>
            {TICKETS.map((tk) => (
              <button
                key={tk.folio}
                type="button"
                onClick={() => setSelectedFolio(tk.folio)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedFolio === tk.folio
                    ? 'bg-sky-500 text-white dark:text-slate-950 shadow'
                    : 'bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10'
                }`}
              >
                {tk.folio}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3 p-4 rounded-2xl bg-white/85 dark:bg-slate-950/75 border border-sky-500/25 dark:border-sky-400/25 backdrop-blur-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-sky-500" />
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {t.liveTracking} {ticket.vehicle} ({ticket.plate})
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {ticket.eta}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {t.stages.map((label, idx) => {
                const done = idx <= ticket.stage;
                return (
                  <div
                    key={label}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      done
                        ? 'bg-sky-500/15 border-sky-500/50 text-slate-900 dark:text-white'
                        : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    <div className="flex justify-center mb-1">
                      <CheckCircle2
                        className={`w-4 h-4 ${done ? 'text-sky-500 dark:text-sky-400' : 'text-slate-400 dark:text-slate-600'}`}
                      />
                    </div>
                    <p className="text-[10px] font-bold leading-tight">{label}</p>
                  </div>
                );
              })}
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-start gap-2.5">
              <Camera className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-700 dark:text-slate-300">{ticket.photoNote}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/90 dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 space-y-1.5 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-sky-700 dark:text-sky-300 mb-1">
                <FileText className="w-3.5 h-3.5" />
                {t.approvedBudget}
              </div>
              <div className="flex justify-between text-slate-700 dark:text-slate-300">
                <span>{ticket.service}</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>{t.parts}</span>
                <span>${ticket.partsMxn.toLocaleString()} MXN</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>{t.labor}</span>
                <span>${ticket.laborMxn.toLocaleString()} MXN</span>
              </div>
              <div className="flex justify-between font-black text-slate-900 dark:text-white pt-1.5 border-t border-slate-200 dark:border-white/10">
                <span>{t.total}</span>
                <span className="text-emerald-600 dark:text-emerald-300">${totalMxn.toLocaleString()} MXN</span>
              </div>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 pt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {ticket.warranty}
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 p-4 rounded-2xl bg-white/85 dark:bg-slate-950/75 border border-slate-200 dark:border-white/15 backdrop-blur-xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-amber-500" />
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{t.bookTitle}</h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">{t.bookDesc}</p>

              <div className="space-y-2">
                {[
                  'Revisión Frenos & Suspensión ($350 MXN)',
                  'Escaneo Computarizado OBD-II ($400 MXN)',
                  'Carga & Revisión A/C Automotriz ($650 MXN)',
                ].map((svc) => (
                  <button
                    key={svc}
                    type="button"
                    onClick={() => {
                      setSelectedService(svc);
                      setBookingSent(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      selectedService === svc
                        ? 'bg-amber-500/15 border-amber-500 text-amber-800 dark:text-amber-200'
                        : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {svc}
                  </button>
                ))}
              </div>
            </div>

            {!bookingSent ? (
              <button
                type="button"
                onClick={() => setBookingSent(true)}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 text-white dark:text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                {t.bookBtn}
              </button>
            ) : (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs">
                <p className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  {t.bookedTitle}
                </p>
                <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-1">{selectedService}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
