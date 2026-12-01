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

interface VehicleTicket {
  folio: string;
  vehicle: string;
  plate: string;
  service: string;
  stage: number; // 0: Diagnóstico, 1: Evidencia enviada, 2: En reparación, 3: Listo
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

const STAGES = ['Diagnóstico', 'Foto + Presupuesto', 'En Taller', 'Listo para Recoger'];

export default function MexicaliTallerDemo() {
  const [selectedFolio, setSelectedFolio] = useState<string>('MXL-408');
  const [selectedService, setSelectedService] = useState<string>('Revisión Frenos & Suspensión ($350 MXN)');
  const [bookingSent, setBookingSent] = useState<boolean>(false);

  const ticket = TICKETS.find((t) => t.folio === selectedFolio) ?? TICKETS[0];
  const totalMxn = ticket.laborMxn + ticket.partsMxn;

  return (
    <div className="space-y-5 text-slate-100">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-sky-950/70 to-slate-900 border border-sky-400/30">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-[11px] font-bold flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              Blvd. Lázaro Cárdenas • Mexicali, B.C.
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-bold flex items-center gap-1">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              4.9★ Google Maps (Sin cobros sorpresa)
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
            AutoDiagnóstico Cachanilla — Taller Transparente
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400 font-semibold">Probar folio en vivo:</span>
          {TICKETS.map((t) => (
            <button
              key={t.folio}
              type="button"
              onClick={() => setSelectedFolio(t.folio)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedFolio === t.folio
                  ? 'bg-sky-500 text-slate-950 shadow'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:border-white/25'
              }`}
            >
              {t.folio}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Left: Live Vehicle Status Tracker */}
        <div className="lg:col-span-3 p-4 rounded-2xl bg-slate-950/80 border border-sky-400/25 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-sky-400" />
              <span className="text-xs font-bold text-white">
                Seguimiento en Vivo: {ticket.vehicle} ({ticket.plate})
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {ticket.eta}
            </span>
          </div>

          {/* Progress Steps */}
          <div className="grid grid-cols-4 gap-2">
            {STAGES.map((label, idx) => {
              const done = idx <= ticket.stage;
              return (
                <div
                  key={label}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    done
                      ? 'bg-sky-500/20 border-sky-400/50 text-white'
                      : 'bg-white/5 border-white/10 text-slate-500'
                  }`}
                >
                  <div className="flex justify-center mb-1">
                    <CheckCircle2
                      className={`w-4 h-4 ${done ? 'text-sky-400' : 'text-slate-600'}`}
                    />
                  </div>
                  <p className="text-[10px] font-bold leading-tight">{label}</p>
                </div>
              );
            })}
          </div>

          {/* Photo Evidence & Transparent Breakdown */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5">
            <Camera className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-300">{ticket.photoNote}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-white/10 space-y-1.5 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-sky-300 mb-1">
              <FileText className="w-3.5 h-3.5" />
              Presupuesto Aprobado (Sin Cambios Ocultos)
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Servicio: {ticket.service}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Refacciones originales:</span>
              <span>${ticket.partsMxn.toLocaleString()} MXN</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Mano de obra certificada:</span>
              <span>${ticket.laborMxn.toLocaleString()} MXN</span>
            </div>
            <div className="flex justify-between font-black text-white pt-1.5 border-t border-white/10">
              <span>Total garantizado:</span>
              <span className="text-emerald-300">${totalMxn.toLocaleString()} MXN</span>
            </div>
            <p className="text-[11px] text-emerald-400 flex items-center gap-1 pt-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              {ticket.warranty}
            </p>
          </div>
        </div>

        {/* Right: Quick Diagnostic Booking */}
        <div className="lg:col-span-2 p-4 rounded-2xl bg-slate-950/80 border border-white/15 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-amber-400" />
              <h4 className="text-sm font-extrabold text-white">Agendar Revisión por WhatsApp</h4>
            </div>
            <p className="text-xs text-slate-400">
              El cliente elige su servicio, recibe rango de precio real y confirma cita en 30 segundos sin esperar llamadas.
            </p>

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
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/25'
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
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              Solicitar Cita + Folio por WhatsApp
            </button>
          ) : (
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs">
              <p className="font-bold text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                ¡Pre-folio enviado por WhatsApp!
              </p>
              <p className="text-[11px] text-slate-300 mt-1">
                Servicio: {selectedService}. Recibirás foto de diagnóstico antes de autorizar cualquier gasto.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
