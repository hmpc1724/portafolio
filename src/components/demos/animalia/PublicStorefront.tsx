'use client';

import React, { useMemo, useState } from 'react';
import {
  Bot,
  CalendarPlus,
  CheckCircle2,
  Clock,
  CreditCard,
  Crown,
  HeartPulse,
  MapPin,
  MessageCircle,
  Moon,
  PawPrint,
  Pill,
  Send,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {
  Appointment,
  AppointmentType,
  MembershipPlan,
  PetSpeciesTarget,
  Product,
} from './types';
import { CLINIC_WHATSAPP, CLINIC_WHATSAPP_WA, getTodayISO } from './initialData';
import StripeCheckoutModal, { StripeCheckoutPayload } from './StripeCheckoutModal';

interface PublicStorefrontProps {
  products: Product[];
  memberships: MembershipPlan[];
  appointments: Appointment[];
  onBookAppointment: (apt: Omit<Appointment, 'id' | 'status' | 'bookedByAI'>) => void;
  onStripeCheckoutSuccess: (
    payerName: string,
    payerEmail: string,
    payload: StripeCheckoutPayload,
  ) => void;
  onSwitchToAdmin: () => void;
}

interface CartItem {
  product: Product;
  qty: number;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

const TIME_SLOTS = ['09:00', '10:00', '11:00', '12:00', '13:00', '16:00', '17:00', '18:00'];

export default function PublicStorefront({
  products,
  memberships,
  appointments,
  onBookAppointment,
  onStripeCheckoutSuccess,
  onSwitchToAdmin,
}: PublicStorefrontProps) {
  const [speciesFilter, setSpeciesFilter] = useState<'todos' | PetSpeciesTarget>('todos');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [membershipToast, setMembershipToast] = useState<string | null>(null);
  const [stripePayload, setStripePayload] = useState<StripeCheckoutPayload | null>(null);

  // Estado del Agente IA 24/7
  const [afterHoursMode, setAfterHoursMode] = useState(true);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: '¡Hola! Soy el Asistente IA 24/7 de Veterinaria Animalia 🐾. Aunque la clínica física esté cerrada, puedo cotizar vacunas, recomendarte productos de la tienda o apartar tu cita directo en el calendario. ¿En qué te ayudo?',
      time: '23:42',
    },
  ]);

  // Formulario rápido de cita conectado al calendario
  const [bookingOpen, setBookingOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [petName, setPetName] = useState('');
  const [petSpecies, setPetSpecies] = useState<'Perro' | 'Gato'>('Perro');
  const [aptType, setAptType] = useState<AppointmentType>('vacuna');
  const [serviceName, setServiceName] = useState('Aplicación de Vacuna');
  const [date, setDate] = useState(getTodayISO(0));
  const [time, setTime] = useState('11:00');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const activeProducts = useMemo(() => products.filter((p) => p.active), [products]);

  const filterBySpecies = (p: Product) =>
    speciesFilter === 'todos' || p.species === speciesFilter || p.species === 'ambos';

  const farmaciaProducts = useMemo(
    () => activeProducts.filter((p) => p.section === 'farmacia' && filterBySpecies(p)),
    [activeProducts, speciesFilter],
  );

  const petshopProducts = useMemo(
    () => activeProducts.filter((p) => p.section === 'petshop' && filterBySpecies(p)),
    [activeProducts, speciesFilter],
  );

  const occupiedSlots = useMemo(
    () =>
      appointments
        .filter((a) => a.date === date && a.status !== 'cancelada')
        .map((a) => a.time),
    [appointments, date],
  );

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + (item.product.offerPrice ?? item.product.price) * item.qty,
    0,
  );
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleSendChat = (textToSend?: string) => {
    const query = (textToSend ?? chatInput).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `u-${messages.length + 1}`,
      sender: 'user',
      text: query,
      time: afterHoursMode ? '23:44' : '14:15',
    };

    const lower = query.toLowerCase();
    let reply =
      'Con gusto te ayudo. Ya abrí los horarios disponibles abajo para que elijas el que mejor te acomode y quede guardado en nuestro calendario.';
    let suggestedType: AppointmentType = 'consulta';
    let suggestedService = 'Consulta Veterinaria General';

    if (lower.includes('vacuna') || lower.includes('quintuple') || lower.includes('triple')) {
      reply =
        'Contamos con Vacuna Quíntuple Canina (en oferta a $380 MXN) y Triple Felina ($520 MXN). Puedes apartar tu horario ahora mismo aunque sea de noche y queda confirmado en el calendario.';
      suggestedType = 'vacuna';
      suggestedService = 'Aplicación de Vacuna';
    } else if (lower.includes('baño') || lower.includes('estetica') || lower.includes('estética') || lower.includes('corte')) {
      reply =
        '¡Claro! Nuestro servicio de Baño y Estética incluye corte de uñas y limpieza de oídos. Elige tu horario en la agenda y te esperamos.';
      suggestedType = 'estetica';
      suggestedService = 'Baño y Estética Completa';
    } else if (lower.includes('urgencia') || lower.includes('emergencia') || lower.includes('noche')) {
      reply =
        'Entendido 🚨. Activé prioridad de Urgencia Nocturna. Completa tu nombre, el de tu mascota y el primer horario disponible para alertar al veterinario de guardia.';
      suggestedType = 'urgencia';
      suggestedService = 'Atención de Urgencia';
    } else if (lower.includes('membresia') || lower.includes('membresía') || lower.includes('plan')) {
      reply =
        'Con Club Animalia (desde $349/mes) tienes consultas incluidas y hasta 25% de descuento en farmacia, vacunas y accesorios. Revisa los planes más abajo.';
    }

    const aiMsg: ChatMessage = {
      id: `ai-${messages.length + 2}`,
      sender: 'ai',
      text: reply,
      time: afterHoursMode ? '23:44' : '14:15',
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setChatInput('');
    setAptType(suggestedType);
    setServiceName(suggestedService);
    setBookingOpen(true);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !petName.trim()) return;
    onBookAppointment({
      clientName: clientName.trim(),
      phone: phone.trim() || '622 000 0000',
      petName: petName.trim(),
      petSpecies,
      type: aptType,
      serviceName,
      date,
      time,
      notes: afterHoursMode
        ? 'Agendada por Agente IA fuera de horario.'
        : 'Agendada por Agente IA en línea.',
    });
    setBookingConfirmed(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `ai-conf-${Date.now()}`,
        sender: 'ai',
        text: `✅ ¡Listo! Cita agendada para ${petName} (${clientName}) el ${date} a las ${time} hrs. Ya aparece en el Calendario del Administrador.`,
        time: afterHoursMode ? '23:45' : '14:16',
      },
    ]);
    setClientName('');
    setPhone('');
    setPetName('');
  };

  const renderProductCard = (product: Product) => {
    const hasOffer = typeof product.offerPrice === 'number' && product.offerPrice < product.price;
    const finalPrice = product.offerPrice ?? product.price;

    return (
      <article
        key={product.id}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white/80 shadow-sm backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-slate-900/70"
      >
        <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-slate-900/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              {product.category}
            </span>
            {hasOffer && (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-500 px-2.5 py-1 text-[11px] font-bold text-white shadow">
                <Tag className="h-3 w-3" /> OFERTA
              </span>
            )}
          </div>
          <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-sm">
            {product.species === 'perro' ? '🐶 Perros' : product.species === 'gato' ? '🐱 Gatos' : '🐾 Ambos'}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{product.name}</h3>
          <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {product.description}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 dark:border-white/10">
            <div>
              {hasOffer && (
                <span className="block text-xs text-slate-400 line-through">
                  ${product.price.toLocaleString('es-MX')} MXN
                </span>
              )}
              <span className="text-lg font-extrabold text-teal-600 dark:text-teal-400">
                ${finalPrice.toLocaleString('es-MX')} <span className="text-xs font-medium">MXN</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-teal-600 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Agregar
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-14 pb-16">
      {/* HERO LIQUID GLASS CON VIDEOCLIP */}
      <section className="relative overflow-hidden rounded-3xl border border-white/40 bg-slate-900 p-6 text-white shadow-2xl backdrop-blur-xl sm:p-10">
        <video
          src="/videos/animalia-hero.mp4"
          poster="/images/animalia-hero.jpg"
          width={1280}
          height={720}
          autoPlay
          muted
          loop
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-teal-900/80 via-sky-900/75 to-slate-950/90" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col items-center space-y-5 text-center lg:col-span-7">
            <h1 className="sr-only">Animalia Clínica Veterinaria</h1>
            <div className="mx-auto flex w-full max-w-sm items-center justify-center overflow-hidden rounded-3xl bg-white px-6 py-3 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/animalia/logo.png"
                alt="Animalia Clínica Veterinaria"
                className="h-24 w-auto scale-125 object-contain sm:h-28"
              />
            </div>
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-semibold backdrop-blur-md">
              <PawPrint className="h-4 w-4 text-amber-300" />
              Clínica, Farmacia &amp; Pet Shop • WhatsApp: {CLINIC_WHATSAPP}
            </div>
            <p className="text-xl font-extrabold text-white sm:text-3xl leading-snug">
              Cuidado médico, vacunas y accesorios para tu mejor amigo,{' '}
              <span className="text-amber-300">24/7</span>.
            </p>
            <p className="max-w-2xl text-sm text-sky-100 sm:text-base">
              Agenda citas incluso fuera de horario con nuestro Agente IA, surte medicamentos y
              vacunas certificadas, consiente a tu mascota en nuestra tienda y ahorra cada mes con
              las membresías del Club Animalia.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <a
                href="#agente-ia"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-amber-300"
              >
                <Bot className="h-4 w-4" />
                Agendar con IA 24/7
              </a>
              <a
                href="#farmacia"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/25"
              >
                <Pill className="h-4 w-4" />
                Farmacia & Vacunas
              </a>
              <a
                href="#petshop"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/25"
              >
                <ShoppingBag className="h-4 w-4" />
                Juguetes, Ropa y Collares
              </a>
            </div>
          </div>

          {/* Tarjeta rápida con Videoclip y estado */}
          <div className="space-y-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-lg lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/20 bg-slate-950">
              <video
                src="/videos/animalia-hero.mp4"
                poster="/images/animalia-hero.jpg"
                width={640}
                height={360}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="aspect-video w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between border-b border-white/15 pb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                Estado del Sistema en Vivo
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Agente IA Activo
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-left">
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-xs text-sky-200">Productos Activos</p>
                <p className="mt-1 text-2xl font-extrabold">{activeProducts.length}</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-xs text-sky-200">Citas en Agenda</p>
                <p className="mt-1 text-2xl font-extrabold">{appointments.length}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onSwitchToAdmin}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-900 shadow transition hover:bg-sky-50"
            >
              <Sparkles className="h-4 w-4 text-teal-600" />
              Probar Modo Administrador (Ver cambios en vivo)
            </button>
          </div>
        </div>
      </section>

      {/* GALERÍA REAL DE LA CLÍNICA Y TIENDA */}
      <section className="grid gap-5 md:grid-cols-3">
        <a
          href="#agente-ia"
          className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-slate-900/75"
        >
          <div className="h-52 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/animalia/clinica-recepcion.png"
              alt="Recepción Clínica Veterinaria Animalia"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              Instalaciones Reales
            </span>
            <h3 className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">
              Clínica &amp; Recepción Animalia
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Atención médica, alimentos especializados y agenda de citas 24/7.
            </p>
          </div>
        </a>

        <a
          href="#farmacia"
          className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-slate-900/75"
        >
          <div className="h-52 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/animalia/farmacia-estantes.png"
              alt="Farmacia y medicamentos veterinarios Animalia"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Farmacia Certificada
            </span>
            <h3 className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">
              Medicamentos, Vacunas &amp; Premios
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Fiproderm, NexGard, shampoos medicados, Churu y esquema de vacunas.
            </p>
          </div>
        </a>

        <a
          href="#petshop"
          className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-slate-900/75"
        >
          <div className="h-52 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/animalia/petshop-accesorios.png"
              alt="Pet Shop juguetes, collares y correas Animalia"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Pet Shop
            </span>
            <h3 className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">
              Juguetes, Collares, Correas y Ropa
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Peluches interactivos, pecheras, rascadores para gato y accesorios.
            </p>
          </div>
        </a>
      </section>

      {/* AGENTE IA 24/7 + RESERVA DIRECTA EN CALENDARIO */}
      <section
        id="agente-ia"
        className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              <Bot className="h-4 w-4" />
              Asistente Inteligente Conectado a la Agenda
            </div>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              Agente IA 24/7 — Atiende y agenda fuera de horario
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setAfterHoursMode((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              afterHoursMode
                ? 'bg-indigo-950 text-amber-300 ring-1 ring-indigo-400/40'
                : 'bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-200'
            }`}
          >
            <Moon className="h-4 w-4" />
            {afterHoursMode ? 'Simulación: 11:45 PM (Fuera de horario)' : 'Simulación: Horario normal'}
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Ventana de Chat */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-slate-950/60 lg:col-span-6">
            <div className="flex-1 space-y-3 overflow-y-auto pr-1 max-h-72">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed shadow-sm ${
                      m.sender === 'user'
                        ? 'bg-teal-600 text-white'
                        : 'bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <p>{m.text}</p>
                    <span className="mt-1 block text-[10px] opacity-70">{m.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                'Quiero vacuna para mi perro',
                'Cita de baño y estética',
                'Tengo una urgencia nocturna',
              ].map((quick) => (
                <button
                  key={quick}
                  type="button"
                  onClick={() => handleSendChat(quick)}
                  className="rounded-full border border-teal-500/30 bg-teal-50 px-3 py-1 text-[11px] font-semibold text-teal-800 transition hover:bg-teal-100 dark:bg-teal-950/50 dark:text-teal-200"
                >
                  {quick}
                </button>
              ))}
            </div>

            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                placeholder="Escribe tu consulta o qué servicio necesitas..."
                className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-teal-500 dark:border-white/15 dark:bg-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={() => handleSendChat()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-teal-500"
              >
                <Send className="h-3.5 w-3.5" />
                Enviar
              </button>
            </div>
          </div>

          {/* Panel de Confirmación en Calendario */}
          <form
            onSubmit={handleConfirmBooking}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-950/50 lg:col-span-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <CalendarPlus className="h-4 w-4 text-teal-600" />
                Apartar Cita Directo en Calendario {bookingOpen && '• Listo'}
              </h3>
              <span className="text-[11px] font-medium text-slate-500">Se refleja en el Admin</span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Tu nombre
                </label>
                <input
                  required
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ej. Laura Gómez"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="622 123 4567"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Nombre de tu mascota
                </label>
                <input
                  required
                  type="text"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  placeholder="Ej. Rocky"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Especie y Servicio
                </label>
                <div className="flex gap-2">
                  <select
                    value={petSpecies}
                    onChange={(e) => setPetSpecies(e.target.value as 'Perro' | 'Gato')}
                    className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="Perro">Perro</option>
                    <option value="Gato">Gato</option>
                  </select>
                  <select
                    value={aptType}
                    onChange={(e) => {
                      const val = e.target.value as AppointmentType;
                      setAptType(val);
                      const map: Record<AppointmentType, string> = {
                        consulta: 'Consulta Médica',
                        vacuna: 'Aplicación de Vacuna',
                        estetica: 'Baño y Estética',
                        urgencia: 'Urgencia Nocturna',
                      };
                      setServiceName(map[val]);
                    }}
                    className="flex-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="vacuna">Vacuna</option>
                    <option value="consulta">Consulta</option>
                    <option value="estetica">Estética</option>
                    <option value="urgencia">Urgencia</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Fecha
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Horario disponible
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {TIME_SLOTS.map((slot) => {
                    const taken = occupiedSlots.includes(slot);
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={taken}
                        onClick={() => setTime(slot)}
                        className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                          taken
                            ? 'cursor-not-allowed bg-slate-200 text-slate-400 line-through dark:bg-slate-800'
                            : time === slot
                              ? 'bg-teal-600 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-teal-50 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              {bookingConfirmed ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  ¡Cita guardada en el calendario!
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                  <Clock className="h-3.5 w-3.5" /> Confirmación instantánea
                </span>
              )}

              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-teal-600 dark:bg-teal-500 dark:text-slate-950"
              >
                Confirmar Cita con IA
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FILTRO DE ESPECIE + BOTÓN CARRITO */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Filtrar tienda:</span>
          {(['todos', 'perro', 'gato'] as const).map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => setSpeciesFilter(sp)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                speciesFilter === sp
                  ? 'bg-teal-600 text-white shadow'
                  : 'bg-white/70 text-slate-700 hover:bg-white dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {sp === 'todos' ? '🐾 Todos' : sp === 'perro' ? '🐶 Perros' : '🐱 Gatos'}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-teal-600 dark:bg-white dark:text-slate-900"
        >
          <ShoppingCart className="h-4 w-4" />
          Carrito ({cartCount}) • ${cartTotal.toLocaleString('es-MX')} MXN
        </button>
      </div>

      {/* SECCIÓN 1: FARMACIA & VACUNAS */}
      <section id="farmacia" className="space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            <HeartPulse className="h-4 w-4" /> Salud Preventiva & Receta
          </span>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            Medicamentos y Vacunas
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Precios y ofertas actualizados en tiempo real desde el Modo Administrador.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {farmaciaProducts.map(renderProductCard)}
        </div>
      </section>

      {/* SECCIÓN 2: PET SHOP (JUGUETES, ROPA, COLLARES) */}
      <section id="petshop" className="space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <ShoppingBag className="h-4 w-4" /> Boutique & Accesorios
          </span>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            Juguetes, Ropa y Collares para Perros y Gatos
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {petshopProducts.map(renderProductCard)}
        </div>
      </section>

      {/* SECCIÓN 3: CLUB ANIMALIA (MEMBRESÍAS TIPO GIMNASIO) */}
      <section id="membresias" className="space-y-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            <Crown className="h-3.5 w-3.5" /> Nuevo • Membresías tipo Gimnasio
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            Club Animalia — Planes Mensuales de Salud y Estética
          </h2>
          <p className="mx-auto mt-1 max-w-xl text-sm text-slate-600 dark:text-slate-300">
            Mantén protegida a tu mascota todo el año pagando una mensualidad fija con consultas,
            baños y descuentos exclusivos en tienda.
          </p>
        </div>

        {membershipToast && (
          <div className="mx-auto max-w-xl rounded-2xl border border-emerald-400/50 bg-emerald-50 px-4 py-3 text-center text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200">
            {membershipToast}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          {memberships.map((plan) => (
            <div
              key={plan.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/85 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/80"
            >
              <div className={`bg-gradient-to-r ${plan.color} p-6 text-white`}>
                <h3 className="text-xl font-extrabold">{plan.name}</h3>
                <p className="text-xs opacity-90">{plan.tagline}</p>
                <p className="mt-4 text-3xl font-black">
                  ${plan.monthlyPrice} <span className="text-xs font-medium">MXN / mes</span>
                </p>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <ul className="flex-1 space-y-2.5 text-xs text-slate-700 dark:text-slate-200">
                  {plan.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() =>
                    setStripePayload({
                      title: `Membresía ${plan.name}`,
                      subtitle: `Suscripción mensual • ${plan.tagline}`,
                      amountMxn: plan.monthlyPrice,
                      kind: 'membresia',
                      membershipId: plan.id,
                      items: [
                        {
                          description: `Membresía Mensual ${plan.name}`,
                          qty: 1,
                          unitPrice: plan.monthlyPrice,
                        },
                      ],
                    })
                  }
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-3 text-xs font-extrabold text-white shadow-md transition hover:opacity-95"
                >
                  <CreditCard className="h-4 w-4" />
                  Pagar con Stripe (${plan.monthlyPrice}/mes)
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESEÑAS VERIFICADAS Y UBICACIÓN */}
      <section id="resenas" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              Confianza Comprobada
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              Reseñas de Familias en Guaymas
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> 4.9 / 5.0 en Google Maps
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              author: 'Laura M.',
              pet: 'Mamá de Max (Golden)',
              quote:
                'Excelente trato desde que entras. Nos explicaron cada vacuna con mucha paciencia y su expediente quedó listo en línea.',
            },
            {
              author: 'Carlos R.',
              pet: 'Papá de Luna (Gata)',
              quote:
                'El agente de citas nos atendió de noche por WhatsApp y resolvieron la urgencia de nuestra gatita a primera hora.',
            },
            {
              author: 'Sofía G.',
              pet: 'Mamá de Toby (Schnauzer)',
              quote:
                'La mejor clínica en Col. Petrolera. Con la membresía ahorramos en baño, farmacia y siempre hay espacio.',
            },
          ].map((rev) => (
            <article
              key={rev.author}
              className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60"
            >
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                “{rev.quote}”
              </p>
              <div className="mt-4 border-t border-slate-100 pt-3 dark:border-white/10">
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">{rev.author}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{rev.pet}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-teal-200/80 bg-gradient-to-r from-teal-50/90 to-cyan-50/80 p-5 dark:border-teal-500/25 dark:from-slate-900/80 dark:to-slate-900/60">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <MapPin className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              Col. Petrolera, Guaymas, Sonora · Lunes a Sábado 9:00 AM – 7:00 PM
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Urgencias nocturnas y citas directas al {CLINIC_WHATSAPP}
            </p>
          </div>
          <a
            href={`https://wa.me/${CLINIC_WHATSAPP_WA}?text=${encodeURIComponent(
              'Hola Animalia, vi su portal web y me gustaría agendar una cita o pedir información.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-md transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Directo
          </a>
        </div>
      </section>

      {/* DRAWER CARRITO */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col bg-white p-6 shadow-2xl dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-white/10">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Tu Pedido ({cartCount})
              </h3>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="py-12 text-center text-sm text-slate-500">
                  Aún no has agregado medicamentos o accesorios.
                </p>
              ) : (
                cart.map(({ product, qty }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 dark:border-white/10"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {qty} x ${(product.offerPrice ?? product.price).toLocaleString('es-MX')} MXN
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="space-y-2.5 border-t border-slate-200 pt-4 dark:border-white/10">
                <div className="flex items-center justify-between text-base font-extrabold text-slate-900 dark:text-white">
                  <span>Total a pagar</span>
                  <span>${cartTotal.toLocaleString('es-MX')} MXN</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    setStripePayload({
                      title: `Pedido Tienda Animalia (${cartCount} art.)`,
                      subtitle: 'Farmacia & Pet Shop • Pago con tarjeta',
                      amountMxn: cartTotal,
                      kind: 'carrito',
                      items: cart.map((c) => ({
                        description: c.product.name,
                        qty: c.qty,
                        unitPrice: c.product.offerPrice ?? c.product.price,
                        productId: c.product.id,
                      })),
                    });
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-3 text-sm font-extrabold text-white shadow-lg transition hover:opacity-95"
                >
                  <CreditCard className="h-4 w-4" />
                  Pagar con Stripe (${cartTotal.toLocaleString('es-MX')} MXN)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const summary = cart
                      .map(
                        (i) =>
                          `${i.qty}x ${i.product.name} ($${(i.product.offerPrice ?? i.product.price) * i.qty})`,
                      )
                      .join(', ');
                    window.open(
                      `https://wa.me/${CLINIC_WHATSAPP_WA}?text=${encodeURIComponent(
                        `Hola Veterinaria Animalia, quiero apartar este pedido: ${summary}. Total estimado: $${cartTotal} MXN.`,
                      )}`,
                      '_blank',
                    );
                    setCart([]);
                    setCartOpen(false);
                    setMembershipToast(
                      '✅ Pedido enviado hacia WhatsApp de Veterinaria Animalia.',
                    );
                  }}
                  className="w-full rounded-xl border border-emerald-600/40 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300"
                >
                  O apartar por WhatsApp ({CLINIC_WHATSAPP})
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL STRIPE CHECKOUT */}
      {stripePayload && (
        <StripeCheckoutModal
          payload={stripePayload}
          onClose={() => setStripePayload(null)}
          onPaymentSuccess={(payerName, payerEmail, paid) => {
            onStripeCheckoutSuccess(payerName, payerEmail, paid);
            if (paid.kind === 'carrito') {
              setCart([]);
            }
            setMembershipToast(
              `✅ Pago con Stripe aprobado ($${paid.amountMxn.toLocaleString('es-MX')} MXN) por ${paid.title}.`,
            );
          }}
        />
      )}
    </div>
  );
}
