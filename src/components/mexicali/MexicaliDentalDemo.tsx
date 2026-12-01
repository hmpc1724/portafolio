'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Calendar,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Globe,
  MapPin,
  Star,
  Award,
  DollarSign,
} from 'lucide-react';

interface TreatmentOption {
  id: string;
  nameEs: string;
  nameEn: string;
  usdPrice: number;
  usAvgUsd: number;
  brand: string;
  duration: string;
}

const TREATMENTS: TreatmentOption[] = [
  {
    id: 'implant',
    nameEs: 'Implante Dental de Titanio + Corona',
    nameEn: 'Titanium Dental Implant + Crown',
    usdPrice: 890,
    usAvgUsd: 3800,
    brand: 'Straumann® / Nobel Biocare®',
    duration: '2 visitas (Garantía 5 años)',
  },
  {
    id: 'crown',
    nameEs: 'Corona de Zirconia Monolítica',
    nameEn: 'Monolithic Zirconia Crown',
    usdPrice: 380,
    usAvgUsd: 1450,
    brand: 'CAD/CAM 3D Digital Lab',
    duration: 'Mismo día / 48 hrs',
  },
  {
    id: 'rootcanal',
    nameEs: 'Endodoncia con Microscopio + Resina',
    nameEn: 'Microscopic Root Canal + Filling',
    usdPrice: 260,
    usAvgUsd: 1150,
    brand: 'Protocolo ADA / Tomografía 3D',
    duration: '1 sesión (90 min)',
  },
  {
    id: 'cleaning',
    nameEs: 'Limpieza Ultrasónica + Rayos X 3D',
    nameEn: 'Ultrasonic Cleaning + 3D X-Ray',
    usdPrice: 65,
    usAvgUsd: 280,
    brand: 'CBCT Digital + Cavitron',
    duration: '45 min',
  },
];

const SLOTS = [
  { es: 'Mañana 9:30 AM (Transporte Garita)', en: 'Tomorrow 9:30 AM (Border Pickup)' },
  { es: 'Sábado 10:00 AM (Turno Fin de Semana)', en: 'Saturday 10:00 AM (Weekend Slot)' },
  { es: 'Lunes 11:15 AM (Evaluación + 3D)', en: 'Monday 11:15 AM (Consult + 3D Scan)' },
];

export default function MexicaliDentalDemo() {
  const [lang, setLang] = useState<'es' | 'en'>('en');
  const [selectedId, setSelectedId] = useState<string>('implant');
  const [slotIdx, setSlotIdx] = useState<number>(0);
  const [booked, setBooked] = useState<boolean>(false);

  const selected = TREATMENTS.find((t) => t.id === selectedId) ?? TREATMENTS[0];
  const savingsUsd = selected.usAvgUsd - selected.usdPrice;
  const savingsPct = Math.round((savingsUsd / selected.usAvgUsd) * 100);
  const mxnApprox = Math.round(selected.usdPrice * 19.5);

  const isEn = lang === 'en';

  const handleBook = () => {
    setBooked(true);
  };

  return (
    <div className="space-y-5 text-slate-100">
      {/* Top Binational Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-teal-950/80 via-slate-900/90 to-cyan-950/80 border border-teal-400/30">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-300 text-[11px] font-bold flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {isEn ? '5 min from Calexico Border • Justo Sierra' : 'A 5 min de Garita Calexico • Justo Sierra'}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-bold flex items-center gap-1">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              4.9★ (340+ CA/AZ Reviews)
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
            BajaSmile Dental &amp; Implant Center — Mexicali
          </h3>
        </div>

        {/* Language Switcher ES / EN */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950/80 border border-white/15">
          <Globe className="w-3.5 h-3.5 text-cyan-400 ml-1.5" />
          <button
            type="button"
            onClick={() => {
              setLang('en');
              setBooked(false);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              isEn ? 'bg-cyan-500 text-slate-950 shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            EN (USA)
          </button>
          <button
            type="button"
            onClick={() => {
              setLang('es');
              setBooked(false);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              !isEn ? 'bg-cyan-500 text-slate-950 shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            ES (MX)
          </button>
        </div>
      </div>

      {/* Verified Credentials & Zero Hidden Fees */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-white">
              {isEn ? 'Zero Hidden Fees Guarantee' : 'Garantía Cero Costos Ocultos'}
            </p>
            <p className="text-[11px] text-slate-400">
              {isEn ? 'Written itemized plan before sitting' : 'Presupuesto desglosado por escrito'}
            </p>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5">
          <Award className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-white">
              {isEn ? 'UABC & ADA-Grade Sterilization' : 'Especialistas UABC + Protocolo ADA'}
            </p>
            <p className="text-[11px] text-slate-400">
              {isEn ? '3D CBCT Scanner & Digital X-Rays included' : 'Incluye tomografía 3D y entrega digital'}
            </p>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-white">
              {isEn ? '24/7 Bilingual AI Concierge' : 'Agente IA Bilingüe 24/7'}
            </p>
            <p className="text-[11px] text-slate-400">
              {isEn ? 'Send X-rays via WhatsApp for instant quote' : 'Cotiza por WhatsApp con radiografías'}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Treatment + Savings Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
            {isEn ? '1. Select Treatment (Transparent Pricing)' : '1. Selecciona Tratamiento (Precios Reales)'}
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
                  className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-teal-500/20 border-teal-400 shadow-[0_0_20px_rgba(45,212,191,0.2)]'
                      : 'bg-slate-900/70 border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-white">
                      {isEn ? item.nameEn : item.nameEs}
                    </span>
                    <span className="text-sm font-black text-teal-300 shrink-0">
                      ${item.usdPrice} USD
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">{item.brand}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Itemized Quote & WhatsApp Booking */}
        <div className="lg:col-span-2 p-4 rounded-2xl bg-slate-950/80 border border-teal-400/30 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">
                {isEn ? 'Itemized Estimate' : 'Cotización Desglosada'}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                {isEn ? `Save ${savingsPct}% vs US` : `Ahorro ${savingsPct}% vs EE.UU.`}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div className="flex justify-between text-xs text-slate-400">
                <span>{isEn ? 'CA/AZ Avg. Cost:' : 'Promedio EE. UU.:'}</span>
                <span className="line-through">${selected.usAvgUsd.toLocaleString()} USD</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-semibold text-white">
                  {isEn ? 'BajaSmile Price:' : 'Precio BajaSmile:'}
                </span>
                <span className="text-xl font-black text-teal-300">
                  ${selected.usdPrice.toLocaleString()} USD
                </span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>{selected.duration}</span>
                <span>~${mxnApprox.toLocaleString()} MXN</span>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1.5">
                <Calendar className="w-3.5 h-3.5 inline mr-1 text-cyan-400" />
                {isEn ? 'Preferred Appointment Slot:' : 'Horario Preferido:'}
              </label>
              <select
                value={slotIdx}
                onChange={(e) => {
                  setSlotIdx(Number(e.target.value));
                  setBooked(false);
                }}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-teal-400"
              >
                {SLOTS.map((s, idx) => (
                  <option key={s.en} value={idx}>
                    {isEn ? s.en : s.es}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {!booked ? (
            <button
              type="button"
              onClick={handleBook}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer shadow-lg shadow-emerald-500/20"
            >
              <MessageCircle className="w-4 h-4" />
              {isEn
                ? `Lock $${selected.usdPrice} Quote on WhatsApp AI`
                : `Apartar Cotización $${selected.usdPrice} USD en WhatsApp`}
            </button>
          ) : (
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs space-y-1">
              <p className="font-bold text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {isEn ? 'WhatsApp AI Dispatch Ready!' : '¡Cita y Plan Enviados por WhatsApp IA!'}
              </p>
              <p className="text-[11px] text-slate-300">
                {isEn
                  ? `Written plan for ${selected.nameEn} (${selected.brand}) reserved for ${SLOTS[slotIdx].en}.`
                  : `Plan escrito para ${selected.nameEs} (${selected.brand}) apartado para ${SLOTS[slotIdx].es}.`}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-white/10">
            <span className="flex items-center gap-1">
              <DollarSign className="w-3 h-3 text-emerald-400" />
              USD / MXN / Zelle / Card
            </span>
            <span>{isEn ? 'Free Calexico Shuttle' : 'Transporte gratis en Garita'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
