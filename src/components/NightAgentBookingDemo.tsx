'use client';

import React, { useState } from 'react';
import {
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  Dumbbell,
  MessageCircle,
  Moon,
  Send,
  Sparkles,
  Stethoscope,
  PawPrint,
  RefreshCw,
} from 'lucide-react';

export type NightAgentNiche = 'veterinaria' | 'dental' | 'gimnasio';

interface NicheService {
  id: string;
  label: string;
  duration: string;
  price: string;
  clientMessage: string;
  agentReply: string;
}

interface NicheConfig {
  id: NightAgentNiche;
  badge: string;
  businessName: string;
  subtitle: string;
  closedSchedule: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  placeholderName: string;
  defaultClientName: string;
  subjectLabel: string;
  defaultSubject: string;
  slots: string[];
  services: NicheService[];
}

const NICHE_CONFIGS: Record<NightAgentNiche, NicheConfig> = {
  veterinaria: {
    id: 'veterinaria',
    badge: '🐾 Clínica Veterinaria',
    businessName: 'HuellaCare Veterinaria',
    subtitle: 'Guaymas & San Carlos • Agente IA Nocturno',
    closedSchedule: '10:42 PM • Recepción Cerrada (Agente IA Activo)',
    accentText: 'text-emerald-400',
    accentBg: 'bg-emerald-500',
    accentBorder: 'border-emerald-400/40',
    placeholderName: 'Ej. Sofía + Max (Golden)',
    defaultClientName: 'Sofía + Max (Golden)',
    subjectLabel: 'Paciente / Mascota',
    defaultSubject: 'Max (Cachorro 6 meses)',
    slots: ['Mañana 09:00 AM', 'Mañana 11:30 AM', 'Mañana 04:30 PM', 'Mañana 06:00 PM'],
    services: [
      {
        id: 'consulta',
        label: 'Consulta Médica General',
        duration: '30 min',
        price: '$450 MXN',
        clientMessage: 'Hola buenas noches, ¿tienen cita mañana para revisar a mi perro? No quiso cenar hoy.',
        agentReply:
          '¡Hola! Soy el asistente de HuellaCare 🐾. Aunque nuestra clínica cerró a las 8:00 PM, con gusto te aparto espacio prioritario para mañana con la Dra. Valeria. La consulta general es de $450 MXN. ¿Qué horario te acomoda mejor?',
      },
      {
        id: 'vacunas',
        label: 'Vacunación & Desparasitación',
        duration: '20 min',
        price: '$380 MXN',
        clientMessage: 'Buenas noches, ¿qué costo tiene el refuerzo de vacuna múltiple y cuándo puedo llevarlo?',
        agentReply:
          '¡Hola! El refuerzo múltiple + revisión preventiva cuesta $380 MXN (incluye cartilla digital). Tengo espacios disponibles mañana en la mañana y por la tarde. Selecciona tu horario para confirmarte de inmediato:',
      },
      {
        id: 'estetica',
        label: 'Baño Medicado & Estética',
        duration: '90 min',
        price: '$520 MXN',
        clientMessage: 'Hola, ¿agendan baño y corte para mañana sábado? Ahorita ya está cerrado verdad.',
        agentReply:
          '¡Sí agendamos 24/7! Nuestro horario de estética abre a las 9:00 AM. El servicio completo (baño hipoalergénico, corte, limpieza de oídos y uñas) es de $520 MXN. Elige tu hora de entrega:',
      },
    ],
  },
  dental: {
    id: 'dental',
    badge: '🦷 Clínica Dental',
    businessName: 'DentCare Especializada',
    subtitle: 'Guaymas Centro • Agente IA de Citas',
    closedSchedule: '11:15 PM • Consultorio Cerrado (Agente IA Activo)',
    accentText: 'text-cyan-400',
    accentBg: 'bg-cyan-500',
    accentBorder: 'border-cyan-400/40',
    placeholderName: 'Ej. Carlos Mendoza',
    defaultClientName: 'Carlos Mendoza',
    subjectLabel: 'Motivo / Especialidad',
    defaultSubject: 'Valoración + Limpieza',
    slots: ['Mañana 09:30 AM', 'Mañana 12:00 PM', 'Mañana 04:00 PM', 'Mañana 05:30 PM'],
    services: [
      {
        id: 'limpieza',
        label: 'Limpieza Ultrasónica + Revisión',
        duration: '45 min',
        price: '$650 MXN',
        clientMessage: 'Hola, disculpen la hora. ¿Tienen cita mañana para limpieza dental y cuánto cuesta?',
        agentReply:
          '¡Buenas noches! En DentCare te atendemos 24/7 por este medio 🦷. La limpieza ultrasónica con cámara intraoral cuesta $650 MXN. Ya revisé la agenda del Dr. Ramírez para mañana; elige el horario que prefieras:',
      },
      {
        id: 'dolor',
        label: 'Urgencia / Dolor de Muela',
        duration: '40 min',
        price: '$500 MXN',
        clientMessage: 'Me empezó a doler mucho una muela ahorita en la noche, ¿me pueden ver a primera hora?',
        agentReply:
          'Lamento la molestia, vamos a resolverlo a primera hora. Te reservo bloque de urgencia dental ($500 MXN valoración + radiografía periapical). El primer espacio libre es mañana a las 09:30 AM. Confirma aquí:',
      },
      {
        id: 'ortodoncia',
        label: 'Valoración Ortodoncia / Brackets',
        duration: '30 min',
        price: 'Sin costo',
        clientMessage: 'Hola, quiero cotizar brackets estéticos o alineadores, ¿cuándo tienen espacio?',
        agentReply:
          '¡Con gusto! La valoración de ortodoncia con escaneo digital es sin costo si agendas por aquí. Te comparto los espacios disponibles de mañana para apartar tu lugar:',
      },
    ],
  },
  gimnasio: {
    id: 'gimnasio',
    badge: '🏋️ Gimnasio & Fitness',
    businessName: 'ApexFit Club Deportivo',
    subtitle: 'San Carlos & Miramar • Agente IA 24/7',
    closedSchedule: '10:55 PM • Recepción Cerrada (Agente IA Activo)',
    accentText: 'text-amber-400',
    accentBg: 'bg-amber-500',
    accentBorder: 'border-amber-400/40',
    placeholderName: 'Ej. Andrea López',
    defaultClientName: 'Andrea López',
    subjectLabel: 'Objetivo / Clase',
    defaultSubject: 'Clase Muestra + Recorrido',
    slots: ['Mañana 07:00 AM', 'Mañana 09:00 AM', 'Mañana 06:00 PM', 'Mañana 07:30 PM'],
    services: [
      {
        id: 'muestra',
        label: 'Clase Muestra Gratis + Tour',
        duration: '60 min',
        price: 'Gratis',
        clientMessage: 'Hola! Quiero ir mañana a probar el gym antes de inscribirme, ¿cómo le hago?',
        agentReply:
          '¡Hola! Qué gusto saludarte 💪. Aunque recepción cerró a las 10:00 PM, te dejo activado tu Pase de Clase Muestra GRATIS para mañana con coach incluido. ¿A qué hora quieres venir?',
      },
      {
        id: 'membresia',
        label: 'Inscripción + Evaluación Física',
        duration: '30 min',
        price: '$790 MXN/mes',
        clientMessage: 'Buenas noches, ¿cuánto cuesta la mensualidad y qué incluye?',
        agentReply:
          'Nuestra membresía total está en $790 MXN/mes (sin plazo forzoso) e incluye pesas, cardio, clases grupales y evaluación física inicial. Agenda tu hora de llegada para recibirte sin filas:',
      },
      {
        id: 'funcional',
        label: 'Sesión Funcional / Coach Personal',
        duration: '50 min',
        price: '$250 MXN',
        clientMessage: '¿Tienen clases funcionales temprano mañana? Ya es noche pero quiero apartar lugar.',
        agentReply:
          '¡Sí! Nuestras clases funcionales arrancan desde las 7:00 AM con cupo limitado a 14 personas. Aquí tienes los lugares disponibles para mañana:',
      },
    ],
  },
};

function NicheIcon({ niche, className }: { niche: NightAgentNiche; className?: string }) {
  if (niche === 'veterinaria') return <PawPrint className={className} />;
  if (niche === 'dental') return <Stethoscope className={className} />;
  return <Dumbbell className={className} />;
}

interface NightAgentBookingDemoProps {
  visualMode?: 'boceto' | 'liquid-glass';
  defaultNiche?: NightAgentNiche;
  allowNicheSwitch?: boolean;
}

export default function NightAgentBookingDemo({
  visualMode = 'boceto',
  defaultNiche = 'veterinaria',
  allowNicheSwitch = true,
}: NightAgentBookingDemoProps) {
  const [niche, setNiche] = useState<NightAgentNiche>(defaultNiche);
  const config = NICHE_CONFIGS[niche];

  const [selectedServiceId, setSelectedServiceId] = useState<string>(config.services[0].id);
  const [selectedSlot, setSelectedSlot] = useState<string>(config.slots[0]);
  const [clientName, setClientName] = useState<string>(config.defaultClientName);
  const [booked, setBooked] = useState<boolean>(false);

  const activeService =
    config.services.find((s) => s.id === selectedServiceId) ?? config.services[0];

  const handleChangeNiche = (nextNiche: NightAgentNiche) => {
    const nextCfg = NICHE_CONFIGS[nextNiche];
    setNiche(nextNiche);
    setSelectedServiceId(nextCfg.services[0].id);
    setSelectedSlot(nextCfg.slots[0]);
    setClientName(nextCfg.defaultClientName);
    setBooked(false);
  };

  const folio = `${niche.slice(0, 3).toUpperCase()}-247-${selectedSlot.replace(/\D/g, '').slice(0, 4) || '0900'}`;
  const isBoceto = visualMode === 'boceto';

  return (
    <div className="space-y-5">
      {/* Selector de Giro (Veterinaria / Dental / Gimnasio) */}
      {allowNicheSwitch && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(['veterinaria', 'dental', 'gimnasio'] as NightAgentNiche[]).map((item) => {
              const itemCfg = NICHE_CONFIGS[item];
              const isActive = niche === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleChangeNiche(item)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                    isActive
                      ? isBoceto
                        ? 'bg-sky-500 text-slate-950 border-sky-400'
                        : 'bg-white text-slate-950 border-white shadow-lg'
                      : isBoceto
                        ? 'bg-slate-900/80 text-slate-300 border-sky-500/30 hover:border-sky-400'
                        : 'glass-panel text-slate-700 dark:text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <NicheIcon niche={item} className="w-3.5 h-3.5" />
                  <span>{itemCfg.badge}</span>
                </button>
              );
            })}
          </div>
          <span
            className={`text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${
              isBoceto
                ? 'font-mono bg-sky-950 text-sky-300 border border-sky-500/40'
                : 'bg-indigo-500/15 text-indigo-300 border border-indigo-400/30'
            }`}
          >
            <Moon className="w-3 h-3 text-amber-300" />
            {config.closedSchedule}
          </span>
        </div>
      )}

      {/* Cuerpo principal en 2 columnas: Simulador WhatsApp IA + Agenda en Vivo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Columna Izquierda: Conversación nocturna automática */}
        <div
          className={`lg:col-span-7 rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-4 ${
            isBoceto
              ? 'bg-[#091324] border border-dashed border-sky-400/50 font-mono'
              : 'glass-panel border border-white/15 bg-slate-950/60'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    isBoceto ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                  }`}
                >
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                    {config.businessName}
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </h4>
                  <p className="text-[11px] text-slate-400">{config.subtitle}</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                RESPUESTA &lt; 2s
              </span>
            </div>

            {/* Selector de consulta del cliente fuera de horario */}
            <div>
              <span className="text-[11px] font-semibold text-slate-400 block mb-2">
                1. Elige qué preguntó el cliente por la noche:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {config.services.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => {
                      setSelectedServiceId(srv.id);
                      setBooked(false);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all border ${
                      selectedServiceId === srv.id
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md'
                        : 'bg-slate-900/70 text-slate-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    {srv.label} ({srv.price})
                  </button>
                ))}
              </div>
            </div>

            {/* Burbujas del Chat */}
            <div className="space-y-3 pt-1">
              {/* Mensaje del cliente */}
              <div className="flex justify-end">
                <div className="max-w-[88%] rounded-2xl rounded-tr-sm px-3.5 py-2.5 bg-sky-600/30 border border-sky-400/30 text-slate-100 text-xs leading-relaxed">
                  <div className="flex items-center justify-between gap-3 mb-1 text-[10px] text-sky-300 font-bold">
                    <span>Cliente • {clientName || config.defaultClientName}</span>
                    <span>10:42 PM</span>
                  </div>
                  {activeService.clientMessage}
                </div>
              </div>

              {/* Respuesta automática del Agente IA */}
              <div className="flex justify-start">
                <div className="max-w-[92%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 bg-slate-900/90 border border-emerald-400/30 text-slate-200 text-xs leading-relaxed shadow-lg">
                  <div className="flex items-center gap-1.5 mb-1 text-[10px] text-emerald-400 font-bold">
                    <Sparkles className="w-3 h-3" />
                    <span>Agente IA Gemini • Respuesta Automática 24/7</span>
                  </div>
                  {activeService.agentReply}
                </div>
              </div>

              {booked && (
                <div className="flex justify-start">
                  <div className="max-w-[92%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 bg-emerald-500/15 border border-emerald-400/50 text-emerald-100 text-xs leading-relaxed">
                    <div className="flex items-center gap-1.5 mb-1 text-[10px] text-emerald-300 font-extrabold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>CITA CONFIRMADA EN AGENDA • FOLIO {folio}</span>
                    </div>
                    ¡Listo, <strong>{clientName || config.defaultClientName}</strong>! Quedaste agendado para{' '}
                    <strong>{activeService.label}</strong> el <strong>{selectedSlot}</strong>. Mañana a las 8:30 AM te
                    llegará un recordatorio automático por WhatsApp.
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              Cero llamadas perdidas fuera de horario
            </span>
            <span className="font-bold text-emerald-300">WhatsApp + Google Calendar</span>
          </div>
        </div>

        {/* Columna Derecha: Panel de confirmación instantánea */}
        <div
          className={`lg:col-span-5 rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-4 ${
            isBoceto
              ? 'bg-[#0b1526] border border-dashed border-sky-400/50 font-mono'
              : 'glass-panel border border-white/15'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                2. Agenda Automática en Vivo
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white/10 text-slate-200">
                {activeService.duration}
              </span>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                Nombre ({config.subjectLabel}):
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => {
                  setClientName(e.target.value);
                  setBooked(false);
                }}
                placeholder={config.placeholderName}
                className="w-full px-3 py-2 rounded-xl bg-slate-900/80 border border-white/15 text-xs text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1.5">
                Horarios disponibles de mañana:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {config.slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setSelectedSlot(slot);
                      setBooked(false);
                    }}
                    className={`px-2.5 py-2 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 border ${
                      selectedSlot === slot
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md'
                        : 'bg-slate-900/70 text-slate-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>{slot}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/70 border border-white/10 space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Servicio:</span>
                <span className="font-bold text-white">{activeService.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Tarifa estimada:</span>
                <span className="font-bold text-emerald-400">{activeService.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Horario apartado:</span>
                <span className="font-bold text-sky-300">{selectedSlot}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {!booked ? (
              <button
                type="button"
                onClick={() => setBooked(true)}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 hover:brightness-110 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Simular Confirmación del Agente IA</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setBooked(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 border border-white/15 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reiniciar Simulación Nocturna</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
