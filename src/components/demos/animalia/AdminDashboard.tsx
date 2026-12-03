'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  CalendarDays,
  Check,
  Crown,
  Download,
  Edit3,
  FileHeart,
  ImagePlus,
  LayoutDashboard,
  MessageCircle,
  Package,
  Plus,
  Receipt,
  Search,
  Sparkles,
  Tag,
  TrendingUp,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import {
  Appointment,
  AppointmentStatus,
  AppointmentType,
  ClientPet,
  FinanceEntry,
  InvoiceRecord,
  MembershipPlan,
  MembershipTierId,
  Product,
} from './types';
import { CLINIC_OWNER_NAME, CLINIC_WHATSAPP, getTodayISO } from './initialData';
import BillingTicketsPanel, { BillingPrefill } from './BillingTicketsPanel';
import FinanceChartsPanel from './FinanceChartsPanel';
import PetMedicalRecordModal from './PetMedicalRecordModal';

interface AdminDashboardProps {
  products: Product[];
  clients: ClientPet[];
  appointments: Appointment[];
  memberships: MembershipPlan[];
  finances: FinanceEntry[];
  invoices: InvoiceRecord[];
  onUpdateProduct: (updated: Product) => void;
  onAddProduct: (created: Product) => void;
  onUpdateAppointment: (updated: Appointment) => void;
  onAddAppointment: (created: Appointment) => void;
  onAddClient: (created: ClientPet) => void;
  onUpdateClient: (updated: ClientPet) => void;
  onAddFinance: (created: FinanceEntry) => void;
  onIssueInvoice: (invoice: InvoiceRecord) => void;
  onUpdateMembership: (updated: MembershipPlan) => void;
}

type AdminTab =
  | 'dashboard'
  | 'calendario'
  | 'clientes'
  | 'almacen'
  | 'facturacion'
  | 'membresias'
  | 'finanzas';

const HOURS = ['09:00', '10:00', '11:00', '12:00', '13:00', '16:00', '17:00', '18:00'];

export default function AdminDashboard({
  products,
  clients,
  appointments,
  memberships,
  finances,
  invoices,
  onUpdateProduct,
  onAddProduct,
  onUpdateAppointment,
  onAddAppointment,
  onAddClient,
  onUpdateClient,
  onAddFinance,
  onIssueInvoice,
  onUpdateMembership,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  // Calendario state
  const [selectedDate, setSelectedDate] = useState(getTodayISO(0));
  const [editingApt, setEditingApt] = useState<Appointment | null>(null);
  const [newAptModal, setNewAptModal] = useState(false);
  const [newAptForm, setNewAptForm] = useState({
    clientName: '',
    phone: '',
    petName: '',
    petSpecies: 'Perro' as 'Perro' | 'Gato',
    type: 'consulta' as AppointmentType,
    serviceName: 'Consulta Médica',
    date: getTodayISO(0),
    time: '10:00',
  });

  // Clientes state
  const [clientSearch, setClientSearch] = useState('');
  const [newClientModal, setNewClientModal] = useState(false);
  const [newClientForm, setNewClientForm] = useState({
    ownerName: '',
    phone: '',
    email: '',
    petName: '',
    species: 'Perro' as 'Perro' | 'Gato',
    breed: '',
    age: '',
    ownerPhoto: '',
    petPhoto: '',
    membershipId: 'ninguna' as MembershipTierId | 'ninguna',
  });

  // Almacén / Tienda editor state
  const [productSearch, setProductSearch] = useState('');
  const [stockFilter, setStockFilter] = useState<'todos' | 'bajo' | 'caduca'>('todos');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProductModal, setNewProductModal] = useState(false);
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    section: 'petshop' as 'farmacia' | 'petshop',
    category: 'Juguetes',
    species: 'perro' as 'perro' | 'gato' | 'ambos',
    price: 350,
    offerPrice: '',
    stock: 10,
    description: '',
    image: '',
  });

  // Finanzas state
  const [newFinanceModal, setNewFinanceModal] = useState<'ingreso' | 'gasto' | null>(null);
  const [financeConcept, setFinanceConcept] = useState('');
  const [financeAmount, setFinanceAmount] = useState('');

  // Carnet clínico y cobro rápido desde cita
  const [selectedClientForRecord, setSelectedClientForRecord] = useState<ClientPet | null>(null);
  const [billingPrefill, setBillingPrefill] = useState<BillingPrefill | null>(null);
  const [editingPlan, setEditingPlan] = useState<MembershipPlan | null>(null);

  const handleChargeFromAppointment = (apt: Appointment) => {
    const defaultPrices: Record<AppointmentType, number> = {
      consulta: 300,
      vacuna: 450,
      estetica: 450,
      urgencia: 650,
    };
    setBillingPrefill({
      clientName: apt.clientName,
      petName: apt.petName,
      serviceName: apt.serviceName,
      unitPrice: defaultPrices[apt.type],
    });
    setActiveTab('facturacion');
  };

  const buildAppointmentWhatsApp = (apt: Appointment) => {
    const digits = apt.phone.replace(/\D/g, '');
    const full = digits.length === 10 ? `52${digits}` : digits;
    const msg = `Hola ${apt.clientName}, te recordamos tu cita en Veterinaria Animalia para ${apt.petName} (${apt.serviceName}) el ${apt.date} a las ${apt.time} hrs. ¡Te esperamos! 🐾`;
    return `https://wa.me/${full}?text=${encodeURIComponent(msg)}`;
  };

  const todayISO = getTodayISO(0);

  // KPIs Dashboard (estilo Vaiston mejorado)
  const todayAppointments = useMemo(
    () => appointments.filter((a) => a.date === todayISO && a.status !== 'cancelada'),
    [appointments, todayISO],
  );
  const todayEstetica = todayAppointments.filter((a) => a.type === 'estetica').length;
  const lowStockProducts = products.filter((p) => p.stock <= 5);
  const expiringProducts = products.filter(
    (p) => typeof p.expiresInDays === 'number' && p.expiresInDays <= 30,
  );

  const totalIngresos = finances
    .filter((f) => f.type === 'ingreso')
    .reduce((sum, f) => sum + f.amount, 0);
  const totalGastos = finances
    .filter((f) => f.type === 'gasto')
    .reduce((sum, f) => sum + f.amount, 0);
  const utilidad = totalIngresos - totalGastos;

  const weekDays = useMemo(() => {
    return Array.from({ length: 5 }, (_, idx) => {
      const iso = getTodayISO(idx);
      const d = new Date(`${iso}T12:00:00`);
      const label = d.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' });
      return { iso, label };
    });
  }, []);

  const filteredClients = useMemo(() => {
    const q = clientSearch.toLowerCase();
    return clients.filter(
      (c) =>
        c.ownerName.toLowerCase().includes(q) ||
        c.petName.toLowerCase().includes(q) ||
        c.breed.toLowerCase().includes(q),
    );
  }, [clients, clientSearch]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.toLowerCase();
    return products.filter((p) => {
      const matchesText =
        p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      if (!matchesText) return false;
      if (stockFilter === 'bajo') return p.stock <= 5;
      if (stockFilter === 'caduca')
        return typeof p.expiresInDays === 'number' && p.expiresInDays <= 30;
      return true;
    });
  }, [products, productSearch, stockFilter]);

  const exportClientsCSV = () => {
    const header = 'Dueño,Teléfono,Mascota,Especie,Raza,Edad,Membresía,Estado\n';
    const rows = clients
      .map(
        (c) =>
          `"${c.ownerName}","${c.phone}","${c.petName}","${c.species}","${c.breed}","${c.age}","${c.membershipId}","${c.membershipStatus}"`,
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'clientes-animalia.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onLoaded: (dataUrl: string) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    {
      id: 'calendario',
      label: 'Calendario & Citas',
      icon: <CalendarDays className="h-4 w-4" />,
      badge: appointments.filter((a) => a.status === 'pendiente').length || undefined,
    },
    { id: 'clientes', label: 'Clientes & Mascotas', icon: <Users className="h-4 w-4" /> },
    {
      id: 'almacen',
      label: 'Tienda & Almacén',
      icon: <Package className="h-4 w-4" />,
      badge: lowStockProducts.length + expiringProducts.length || undefined,
    },
    { id: 'facturacion', label: 'Facturación & Tickets', icon: <Receipt className="h-4 w-4" /> },
    { id: 'membresias', label: 'Membresías', icon: <Crown className="h-4 w-4" /> },
    { id: 'finanzas', label: 'Finanzas', icon: <Wallet className="h-4 w-4" /> },
  ];

  const aptTypeBadge = (type: AppointmentType) => {
    const styles: Record<AppointmentType, string> = {
      consulta: 'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-900/50 dark:text-sky-200',
      vacuna: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/50 dark:text-emerald-200',
      estetica: 'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-900/50 dark:text-purple-200',
      urgencia: 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-900/50 dark:text-rose-200',
    };
    return styles[type];
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90">
      <div className="grid min-h-[720px] lg:grid-cols-12">
        {/* SIDEBAR ESTILO VAISTON MEJORADO */}
        <aside className="flex flex-col justify-between bg-slate-900 p-5 text-white lg:col-span-3 xl:col-span-2">
          <div>
            <div className="space-y-2.5 border-b border-white/10 pb-4">
              <div className="rounded-xl bg-white px-3 py-2 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/animalia/logo.png"
                  alt="Clínica Veterinaria Animalia"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <p className="text-xs font-extrabold leading-tight text-sky-300">Panel Administrador</p>
                <p className="text-[11px] text-slate-400">
                  {CLINIC_OWNER_NAME} • {CLINIC_WHATSAPP}
                </p>
              </div>
            </div>

            <nav className="mt-5 space-y-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-sky-400/25 to-teal-400/20 text-sky-200 ring-1 ring-sky-400/40'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-slate-950">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-[11px] text-slate-300">
            <p className="flex items-center gap-1.5 font-bold text-emerald-400">
              <Bot className="h-3.5 w-3.5" /> Agente IA 24/7 Activo
            </p>
            <p className="mt-1 text-slate-400">
              Las citas nocturnas llegan directo al calendario con etiqueta IA.
            </p>
          </div>
        </aside>

        {/* CONTENIDO PRINCIPAL */}
        <main className="p-5 sm:p-7 lg:col-span-9 xl:col-span-10">
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  Bienvenida, {CLINIC_OWNER_NAME} — Dashboard General
                </h2>
                <p className="text-xs text-slate-500">
                  Veterinaria Animalia ({CLINIC_WHATSAPP}) • Citas, alertas de almacén y finanzas en vivo.
                </p>
              </div>

              {/* KPIs estilo Vaiston */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-800/50 dark:bg-sky-950/40">
                  <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">Citas de hoy</p>
                  <p className="mt-1 text-3xl font-black text-sky-900 dark:text-white">
                    {todayAppointments.length}
                  </p>
                  <p className="mt-1 text-[11px] text-sky-700/80 dark:text-sky-300/80">
                    {todayAppointments.filter((a) => a.bookedByAI).length} agendadas por IA 24/7
                  </p>
                </div>

                <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-800/50 dark:bg-teal-950/40">
                  <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                    Estética de hoy
                  </p>
                  <p className="mt-1 text-3xl font-black text-teal-900 dark:text-white">
                    {todayEstetica}
                  </p>
                  <p className="mt-1 text-[11px] text-teal-700/80 dark:text-teal-300/80">
                    Servicios de baño y corte
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-800/50 dark:bg-amber-950/40">
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                    Ingresos acumulados
                  </p>
                  <p className="mt-1 text-3xl font-black text-amber-900 dark:text-white">
                    ${totalIngresos.toLocaleString('es-MX')}
                  </p>
                  <p className="mt-1 text-[11px] text-amber-700/80 dark:text-amber-300/80">MXN</p>
                </div>

                <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 dark:border-violet-800/50 dark:bg-violet-950/40">
                  <p className="text-xs font-semibold text-violet-700 dark:text-violet-300">
                    Utilidad neta
                  </p>
                  <p className="mt-1 text-3xl font-black text-emerald-600 dark:text-emerald-400">
                    ${utilidad.toLocaleString('es-MX')}
                  </p>
                  <p className="mt-1 text-[11px] text-violet-700/80 dark:text-violet-300/80">
                    Ingresos menos gastos
                  </p>
                </div>
              </div>

              {/* Alertas estilo Vaiston + Accesos rápidos */}
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 p-5 dark:border-white/10">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    Alertas de Almacén & Farmacia
                  </h3>
                  <div className="mt-4 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setStockFilter('bajo');
                        setActiveTab('almacen');
                      }}
                      className="flex w-full items-center justify-between rounded-xl bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700 transition hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300"
                    >
                      <span>Productos con bajo stock (≤ 5 unidades)</span>
                      <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-white">
                        {lowStockProducts.length}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStockFilter('caduca');
                        setActiveTab('almacen');
                      }}
                      className="flex w-full items-center justify-between rounded-xl bg-amber-50 px-4 py-3 text-xs font-bold text-amber-800 transition hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-300"
                    >
                      <span>Medicamentos/Vacunas que caducan en 30 días</span>
                      <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-white">
                        {expiringProducts.length}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-5 dark:border-white/10">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                      <CalendarDays className="h-4 w-4 text-teal-600" />
                      Próximas Citas de Hoy
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('calendario')}
                      className="text-xs font-bold text-teal-600 hover:underline"
                    >
                      Abrir calendario completo →
                    </button>
                  </div>
                  <div className="mt-3 space-y-2">
                    {todayAppointments.slice(0, 4).map((apt) => (
                      <div
                        key={apt.id}
                        className="flex items-center justify-between rounded-xl border border-slate-200/80 px-3.5 py-2.5 text-xs dark:border-white/10"
                      >
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {apt.time} • {apt.petName} ({apt.clientName})
                          </p>
                          <p className="text-[11px] text-slate-500">{apt.serviceName}</p>
                        </div>
                        {apt.bookedByAI && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                            <Bot className="h-3 w-3" /> IA 24/7
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CALENDARIO & CITAS EDITABLE */}
          {activeTab === 'calendario' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    Calendario & Agenda Editable
                  </h2>
                  <p className="text-xs text-slate-500">
                    Haz clic en cualquier cita para cambiar horario, fecha o estado.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setNewAptModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-teal-600 dark:bg-teal-500 dark:text-slate-950"
                >
                  <Plus className="h-4 w-4" /> Nueva Cita Manual
                </button>
              </div>

              {/* Selector de días */}
              <div className="flex flex-wrap gap-2">
                {weekDays.map((d) => (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => setSelectedDate(d.iso)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold capitalize transition ${
                      selectedDate === d.iso
                        ? 'bg-teal-600 text-white shadow'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {d.iso === todayISO ? `Hoy (${d.label})` : d.label}
                  </button>
                ))}
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                />
              </div>

              {/* Grilla por horas */}
              <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 dark:divide-white/10 dark:border-white/10">
                {HOURS.map((hour) => {
                  const slotApts = appointments.filter(
                    (a) => a.date === selectedDate && a.time === hour,
                  );
                  return (
                    <div key={hour} className="grid grid-cols-12 items-stretch">
                      <div className="col-span-3 flex items-center justify-center border-r border-slate-200 bg-slate-50/70 p-3 text-xs font-bold text-slate-600 dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-300 sm:col-span-2">
                        {hour} hrs
                      </div>
                      <div className="col-span-9 flex flex-wrap items-center gap-2 p-3 sm:col-span-10">
                        {slotApts.length === 0 ? (
                          <button
                            type="button"
                            onClick={() => {
                              setNewAptForm((f) => ({ ...f, date: selectedDate, time: hour }));
                              setNewAptModal(true);
                            }}
                            className="text-xs text-slate-400 hover:text-teal-600"
                          >
                            + Espacio disponible (clic para agendar)
                          </button>
                        ) : (
                          slotApts.map((apt) => (
                            <div
                              key={apt.id}
                              className={`flex flex-1 min-w-[260px] flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition hover:shadow-md ${aptTypeBadge(apt.type)}`}
                            >
                              <button
                                type="button"
                                onClick={() => setEditingApt(apt)}
                                className="flex-1 text-left"
                              >
                                <div className="flex items-center gap-1.5 font-extrabold">
                                  <span>
                                    {apt.petName} ({apt.petSpecies})
                                  </span>
                                  <span>• {apt.clientName}</span>
                                  {apt.bookedByAI && (
                                    <span className="inline-flex items-center gap-0.5 rounded-full bg-indigo-600 px-1.5 py-0.5 text-[10px] text-white">
                                      <Bot className="h-2.5 w-2.5" /> IA
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-[11px] opacity-85">{apt.serviceName}</p>
                              </button>
                              <div className="flex items-center gap-1.5">
                                <a
                                  href={buildAppointmentWhatsApp(apt)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="Enviar recordatorio por WhatsApp"
                                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2 py-1 text-[10px] font-bold text-white hover:bg-emerald-500"
                                >
                                  <MessageCircle className="h-3 w-3" /> WA
                                </a>
                                <button
                                  type="button"
                                  onClick={() => handleChargeFromAppointment(apt)}
                                  title="Generar Ticket o Factura"
                                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2 py-1 text-[10px] font-bold text-white hover:bg-teal-600"
                                >
                                  <Receipt className="h-3 w-3" /> Cobrar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingApt(apt)}
                                  className="rounded-lg bg-white/70 px-2 py-1 text-[10px] font-bold uppercase text-slate-800"
                                >
                                  {apt.status}
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: CLIENTES & MASCOTAS */}
          {activeTab === 'clientes' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    Clientes & Mascotas
                  </h2>
                  <p className="text-xs text-slate-500">
                    Base de datos completa de dueños, mascotas y su plan de membresía.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={exportClientsCSV}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-600"
                  >
                    <Download className="h-3.5 w-3.5" /> Exportar Excel
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewClientModal(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-teal-600 dark:bg-teal-500 dark:text-slate-950"
                  >
                    <Plus className="h-3.5 w-3.5" /> Nuevo Cliente
                  </button>
                </div>
              </div>

              <div className="relative">
                <Search className="absolute top-3 left-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={clientSearch}
                  onChange={(e) => setClientSearch(e.target.value)}
                  placeholder="Buscar por nombre del dueño, mascota o raza..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-xs text-slate-900 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-[11px] uppercase text-slate-500 dark:bg-slate-800/80 dark:text-slate-300">
                    <tr>
                      <th className="px-4 py-3">Dueño / Teléfono</th>
                      <th className="px-4 py-3">Mascota</th>
                      <th className="px-4 py-3">Raza / Edad</th>
                      <th className="px-4 py-3">Membresía</th>
                      <th className="px-4 py-3">Última Visita</th>
                      <th className="px-4 py-3 text-right">Carnet & Contacto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                    {filteredClients.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50/70 dark:hover:bg-white/5">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            {c.ownerPhoto ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={c.ownerPhoto}
                                alt={c.ownerName}
                                className="h-9 w-9 rounded-full object-cover ring-1 ring-slate-200 dark:ring-white/15"
                              />
                            ) : (
                              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-xs font-extrabold text-slate-700 dark:bg-slate-700 dark:text-white">
                                {c.ownerName.charAt(0).toUpperCase()}
                              </div>
                            )}
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white">
                                {c.ownerName}
                              </p>
                              <p className="text-[11px] text-slate-500">{c.phone}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-semibold text-teal-700 dark:text-teal-400">
                          <div className="flex items-center gap-2">
                            {c.petPhoto ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={c.petPhoto}
                                alt={c.petName}
                                className="h-9 w-9 rounded-xl object-cover ring-1 ring-teal-300"
                              />
                            ) : (
                              <span>{c.species === 'Perro' ? '🐶' : '🐱'}</span>
                            )}
                            <span>{c.petName}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                          {c.breed} • {c.age}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={c.membershipId}
                            onChange={(e) => {
                              const tier = e.target.value as MembershipTierId | 'ninguna';
                              onUpdateClient({
                                ...c,
                                membershipId: tier,
                                membershipStatus: tier === 'ninguna' ? 'inactiva' : 'activa',
                              });
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-900 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                          >
                            <option value="ninguna">Sin membresía</option>
                            {memberships.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.name}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3 text-slate-500">{c.lastVisit}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedClientForRecord(c)}
                            className="inline-flex items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1.5 font-bold text-teal-800 hover:bg-teal-600 hover:text-white dark:bg-teal-950/60 dark:text-teal-300"
                          >
                            <FileHeart className="h-3.5 w-3.5" /> Carnet / Expediente
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: TIENDA & ALMACÉN (PRECIOS, OFERTAS, FOTOS) */}
          {activeTab === 'almacen' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    Tienda & Almacén
                  </h2>
                  <p className="text-xs text-slate-500">
                    Cambia precios, activa ofertas o sube fotos nuevas y se actualizan al instante
                    en la tienda pública.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setNewProductModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-teal-600 dark:bg-teal-500 dark:text-slate-950"
                >
                  <Plus className="h-4 w-4" /> Nuevo Producto / Vacuna
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="absolute top-3 left-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Buscar vacuna, medicamento, juguete, collar..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-xs text-slate-900 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                {(['todos', 'bajo', 'caduca'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setStockFilter(f)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      stockFilter === f
                        ? 'bg-slate-900 text-white dark:bg-teal-500 dark:text-slate-950'
                        : 'border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {f === 'todos' ? 'Todos' : f === 'bajo' ? 'Bajo stock' : 'Caducan ≤ 30d'}
                  </button>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 p-4 dark:border-white/10"
                  >
                    <div className="flex gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover bg-slate-100"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-bold uppercase text-teal-600">
                          {p.section === 'farmacia' ? 'Farmacia & Vacunas' : 'Pet Shop'} •{' '}
                          {p.category}
                        </span>
                        <h3 className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                          {p.name}
                        </h3>
                        <div className="mt-1 flex items-center gap-2 text-xs">
                          <span className="font-bold text-slate-900 dark:text-white">
                            ${p.price}
                          </span>
                          {p.offerPrice && (
                            <span className="inline-flex items-center gap-0.5 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
                              <Tag className="h-2.5 w-2.5" /> Oferta: ${p.offerPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-3 text-[11px] dark:border-white/10">
                      <div className="flex gap-2">
                        <span
                          className={`font-bold ${
                            p.stock <= 5 ? 'text-rose-600' : 'text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          Stock: {p.stock}
                        </span>
                        {typeof p.expiresInDays === 'number' && p.expiresInDays <= 30 && (
                          <span className="font-bold text-amber-600">
                            • Caduca en {p.expiresInDays}d
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingProduct(p)}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 font-bold text-slate-800 hover:bg-teal-600 hover:text-white dark:bg-slate-800 dark:text-slate-200"
                      >
                        <Edit3 className="h-3 w-3" /> Editar precio / foto
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: FACTURACIÓN & TICKETS */}
          {activeTab === 'facturacion' && (
            <BillingTicketsPanel
              invoices={invoices}
              clients={clients}
              products={products}
              prefill={billingPrefill}
              onClearPrefill={() => setBillingPrefill(null)}
              onIssueInvoice={onIssueInvoice}
            />
          )}

          {/* TAB 5: MEMBRESÍAS TIPO GIMNASIO */}
          {activeTab === 'membresias' && (
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  Membresías Club Animalia (Estilo Gimnasio)
                </h2>
                <p className="text-xs text-slate-500">
                  Control de socios activos, renovaciones mensuales y beneficios vigentes.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {memberships.map((plan) => {
                  const count = clients.filter((c) => c.membershipId === plan.id).length;
                  return (
                    <div
                      key={plan.id}
                      className="rounded-2xl border border-slate-200 p-5 dark:border-white/10"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {plan.name}
                        </h3>
                        <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-bold text-teal-800">
                          {count} socios
                        </span>
                      </div>
                      <p className="mt-1 text-2xl font-black text-slate-900 dark:text-white">
                        ${plan.monthlyPrice} <span className="text-xs font-normal">MXN/mes</span>
                      </p>
                      <p className="mt-2 text-[11px] text-slate-500">{plan.tagline}</p>
                      <ul className="mt-3 space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                        {plan.benefits.map((b, i) => (
                          <li key={i}>• {b}</li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => setEditingPlan(plan)}
                        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-100 py-2 text-xs font-bold text-slate-800 hover:bg-teal-600 hover:text-white dark:bg-slate-800 dark:text-slate-200"
                      >
                        <Edit3 className="h-3.5 w-3.5" /> Editar plan, costo o beneficios
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
                  Socios con Membresía
                </h3>
                <div className="space-y-2">
                  {clients
                    .filter((c) => c.membershipId !== 'ninguna')
                    .map((c) => (
                      <div
                        key={c.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-4 py-2.5 text-xs dark:bg-slate-800/60"
                      >
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white">
                            {c.petName} ({c.ownerName})
                          </span>
                          <span className="ml-2 text-slate-500">• Plan: {c.membershipId}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                              c.membershipStatus === 'activa'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {c.membershipStatus.replace('_', ' ')}
                          </span>
                          {c.membershipStatus !== 'activa' && (
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateClient({ ...c, membershipStatus: 'activa' })
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white"
                            >
                              <Check className="h-3 w-3" /> Renovar mes
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: FINANZAS */}
          {activeTab === 'finanzas' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    Finanzas de la Clínica
                  </h2>
                  <p className="text-xs text-slate-500">
                    Control de ingresos por consultas, estética, tienda y membresías.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setNewFinanceModal('ingreso')}
                    className="rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-600"
                  >
                    + Nuevo Ingreso
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewFinanceModal('gasto')}
                    className="rounded-xl bg-rose-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-600"
                  >
                    + Nuevo Gasto
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                  <p className="text-xs text-slate-500">Ingresos totales</p>
                  <p className="mt-1 text-2xl font-black text-emerald-600">
                    ${totalIngresos.toLocaleString('es-MX')} MXN
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                  <p className="text-xs text-slate-500">Gastos totales</p>
                  <p className="mt-1 text-2xl font-black text-rose-600">
                    ${totalGastos.toLocaleString('es-MX')} MXN
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                  <p className="text-xs text-slate-500">Utilidad</p>
                  <p className="mt-1 text-2xl font-black text-sky-600">
                    ${utilidad.toLocaleString('es-MX')} MXN
                  </p>
                </div>
              </div>

              <FinanceChartsPanel
                finances={finances}
                totalIngresos={totalIngresos}
                totalGastos={totalGastos}
                utilidad={utilidad}
              />

              <div className="space-y-2 rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <TrendingUp className="h-4 w-4 text-teal-600" /> Movimientos recientes
                </h3>
                {finances.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-xs dark:bg-slate-800/60"
                  >
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{f.concept}</p>
                      <p className="text-[11px] text-slate-500">
                        {f.channel} • {f.date}
                      </p>
                    </div>
                    <span
                      className={`font-extrabold ${
                        f.type === 'ingreso' ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {f.type === 'ingreso' ? '+' : '-'}${f.amount.toLocaleString('es-MX')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL EDITAR CITA */}
      {editingApt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Modificar Cita — {editingApt.petName}
              </h3>
              <button type="button" onClick={() => setEditingApt(null)}>
                <X className="h-4 w-4 text-slate-500" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">Fecha</label>
                <input
                  type="date"
                  value={editingApt.date}
                  onChange={(e) => setEditingApt({ ...editingApt, date: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">Hora</label>
                <select
                  value={editingApt.time}
                  onChange={(e) => setEditingApt({ ...editingApt, time: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                >
                  {HOURS.map((h) => (
                    <option key={h} value={h}>
                      {h} hrs
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">Estado</label>
                <select
                  value={editingApt.status}
                  onChange={(e) =>
                    setEditingApt({ ...editingApt, status: e.target.value as AppointmentStatus })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                >
                  <option value="pendiente">Pendiente</option>
                  <option value="confirmada">Confirmada</option>
                  <option value="completada">Completada</option>
                  <option value="cancelada">Cancelada</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">Notas médicas</label>
                <input
                  type="text"
                  value={editingApt.notes ?? ''}
                  onChange={(e) => setEditingApt({ ...editingApt, notes: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingApt(null)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  onUpdateAppointment(editingApt);
                  setEditingApt(null);
                }}
                className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white"
              >
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL NUEVA CITA MANUAL */}
      {newAptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onAddAppointment({
                id: `apt-${Date.now()}`,
                ...newAptForm,
                status: 'confirmada',
                bookedByAI: false,
              });
              setNewAptModal(false);
            }}
            className="w-full max-w-md rounded-2xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-white"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <h3 className="text-sm font-extrabold">Nueva Cita en Calendario</h3>
              <button type="button" onClick={() => setNewAptModal(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid gap-3 text-xs">
              <input
                required
                placeholder="Nombre del cliente"
                value={newAptForm.clientName}
                onChange={(e) => setNewAptForm({ ...newAptForm, clientName: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
              />
              <input
                required
                placeholder="Nombre de la mascota"
                value={newAptForm.petName}
                onChange={(e) => setNewAptForm({ ...newAptForm, petName: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={newAptForm.date}
                  onChange={(e) => setNewAptForm({ ...newAptForm, date: e.target.value })}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
                <select
                  value={newAptForm.time}
                  onChange={(e) => setNewAptForm({ ...newAptForm, time: e.target.value })}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                >
                  {HOURS.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>
              <input
                placeholder="Servicio (Ej. Baño y corte, Vacuna)"
                value={newAptForm.serviceName}
                onChange={(e) => setNewAptForm({ ...newAptForm, serviceName: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-teal-600 py-2.5 text-xs font-bold text-white"
            >
              Agendar Cita
            </button>
          </form>
        </div>
      )}

      {/* MODAL EDITAR PRODUCTO (PRECIOS, OFERTAS, FOTO) */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <h3 className="text-sm font-extrabold">Editar Producto / Oferta / Foto</h3>
              <button type="button" onClick={() => setEditingProduct(null)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold">Nombre</label>
                <input
                  type="text"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="mb-1 block font-semibold">Precio MXN</label>
                  <input
                    type="number"
                    value={editingProduct.price}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, price: Number(e.target.value) || 0 })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Precio Oferta</label>
                  <input
                    type="number"
                    placeholder="Opcional"
                    value={editingProduct.offerPrice ?? ''}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        offerPrice: e.target.value ? Number(e.target.value) : undefined,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Stock</label>
                  <input
                    type="number"
                    value={editingProduct.stock}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, stock: Number(e.target.value) || 0 })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-semibold">Subir foto nueva</label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-teal-500 bg-teal-50/50 px-3 py-3 font-bold text-teal-700 hover:bg-teal-50 dark:bg-teal-950/30 dark:text-teal-300">
                  <ImagePlus className="h-4 w-4" />
                  Seleccionar imagen desde tu equipo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e, (url) =>
                        setEditingProduct({ ...editingProduct, image: url }),
                      )
                    }
                  />
                </label>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  onUpdateProduct(editingProduct);
                  setEditingProduct(null);
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white"
              >
                <Sparkles className="h-3.5 w-3.5" /> Publicar en Tienda
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL NUEVO PRODUCTO */}
      {newProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onAddProduct({
                id: `prod-${Date.now()}`,
                name: newProductForm.name,
                section: newProductForm.section,
                category: newProductForm.category,
                species: newProductForm.species,
                price: newProductForm.price,
                offerPrice: newProductForm.offerPrice
                  ? Number(newProductForm.offerPrice)
                  : undefined,
                stock: newProductForm.stock,
                image:
                  newProductForm.image ||
                  products[0]?.image ||
                  '',
                description: newProductForm.description || 'Producto agregado desde Modo Administrador.',
                active: true,
              });
              setNewProductModal(false);
            }}
            className="w-full max-w-md rounded-2xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-white"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <h3 className="text-sm font-extrabold">Nuevo Producto en Tienda</h3>
              <button type="button" onClick={() => setNewProductModal(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid gap-3 text-xs">
              <input
                required
                placeholder="Nombre del producto o vacuna"
                value={newProductForm.name}
                onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newProductForm.section}
                  onChange={(e) =>
                    setNewProductForm({
                      ...newProductForm,
                      section: e.target.value as 'farmacia' | 'petshop',
                    })
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                >
                  <option value="farmacia">Farmacia y Vacunas</option>
                  <option value="petshop">Pet Shop (Juguetes/Ropa/Collares)</option>
                </select>
                <select
                  value={newProductForm.species}
                  onChange={(e) =>
                    setNewProductForm({
                      ...newProductForm,
                      species: e.target.value as 'perro' | 'gato' | 'ambos',
                    })
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                >
                  <option value="perro">Perros</option>
                  <option value="gato">Gatos</option>
                  <option value="ambos">Ambos</option>
                </select>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  placeholder="Precio"
                  value={newProductForm.price}
                  onChange={(e) =>
                    setNewProductForm({ ...newProductForm, price: Number(e.target.value) || 0 })
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
                <input
                  type="number"
                  placeholder="Oferta (opc.)"
                  value={newProductForm.offerPrice}
                  onChange={(e) =>
                    setNewProductForm({ ...newProductForm, offerPrice: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
                <input
                  type="number"
                  placeholder="Stock"
                  value={newProductForm.stock}
                  onChange={(e) =>
                    setNewProductForm({ ...newProductForm, stock: Number(e.target.value) || 0 })
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-teal-500 px-3 py-2.5 font-bold text-teal-700 dark:text-teal-300">
                <ImagePlus className="h-4 w-4" /> Subir foto del producto
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleImageUpload(e, (url) =>
                      setNewProductForm((f) => ({ ...f, image: url })),
                    )
                  }
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-teal-600 py-2.5 text-xs font-bold text-white"
            >
              Crear y Publicar en Tienda
            </button>
          </form>
        </div>
      )}

      {/* MODAL NUEVO CLIENTE */}
      {newClientModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onAddClient({
                id: `cli-${Date.now()}`,
                ...newClientForm,
                ownerPhoto: newClientForm.ownerPhoto || undefined,
                petPhoto: newClientForm.petPhoto || undefined,
                membershipStatus:
                  newClientForm.membershipId === 'ninguna' ? 'inactiva' : 'activa',
                lastVisit: todayISO,
                active: true,
              });
              setNewClientForm({
                ownerName: '',
                phone: '',
                email: '',
                petName: '',
                species: 'Perro',
                breed: '',
                age: '',
                ownerPhoto: '',
                petPhoto: '',
                membershipId: 'ninguna',
              });
              setNewClientModal(false);
            }}
            className="w-full max-w-md rounded-2xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-white"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <h3 className="text-sm font-extrabold">Registrar Cliente y Mascota</h3>
              <button type="button" onClick={() => setNewClientModal(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid gap-3 text-xs">
              <input
                required
                placeholder="Nombre completo del dueño"
                value={newClientForm.ownerName}
                onChange={(e) => setNewClientForm({ ...newClientForm, ownerName: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
              />
              <input
                required
                placeholder="Teléfono / WhatsApp"
                value={newClientForm.phone}
                onChange={(e) => setNewClientForm({ ...newClientForm, phone: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  placeholder="Nombre de la mascota"
                  value={newClientForm.petName}
                  onChange={(e) => setNewClientForm({ ...newClientForm, petName: e.target.value })}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
                <select
                  value={newClientForm.species}
                  onChange={(e) =>
                    setNewClientForm({
                      ...newClientForm,
                      species: e.target.value as 'Perro' | 'Gato',
                    })
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                >
                  <option value="Perro">Perro</option>
                  <option value="Gato">Gato</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  placeholder="Raza"
                  value={newClientForm.breed}
                  onChange={(e) => setNewClientForm({ ...newClientForm, breed: e.target.value })}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
                <input
                  placeholder="Edad (ej. 2 años)"
                  value={newClientForm.age}
                  onChange={(e) => setNewClientForm({ ...newClientForm, age: e.target.value })}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-sky-500 bg-sky-50/40 p-2.5 text-center font-bold text-sky-700 hover:bg-sky-50 dark:bg-sky-950/30 dark:text-sky-300">
                  {newClientForm.ownerPhoto ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={newClientForm.ownerPhoto}
                      alt="Foto cliente"
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <ImagePlus className="h-4 w-4" />
                  )}
                  <span className="text-[11px]">
                    {newClientForm.ownerPhoto ? 'Cambiar foto cliente' : 'Foto del cliente'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e, (url) =>
                        setNewClientForm((f) => ({ ...f, ownerPhoto: url })),
                      )
                    }
                  />
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-teal-500 bg-teal-50/40 p-2.5 text-center font-bold text-teal-700 hover:bg-teal-50 dark:bg-teal-950/30 dark:text-teal-300">
                  {newClientForm.petPhoto ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={newClientForm.petPhoto}
                      alt="Foto mascota"
                      className="h-10 w-10 rounded-xl object-cover"
                    />
                  ) : (
                    <ImagePlus className="h-4 w-4" />
                  )}
                  <span className="text-[11px]">
                    {newClientForm.petPhoto ? 'Cambiar foto mascota' : 'Foto de la mascota'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e, (url) =>
                        setNewClientForm((f) => ({ ...f, petPhoto: url })),
                      )
                    }
                  />
                </label>
              </div>
            </div>
            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-teal-600 py-2.5 text-xs font-bold text-white"
            >
              Guardar Cliente
            </button>
          </form>
        </div>
      )}

      {/* MODAL EDITAR PLAN DE MEMBRESÍA */}
      {editingPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-white">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <h3 className="text-sm font-extrabold">Editar Plan — {editingPlan.name}</h3>
              <button type="button" onClick={() => setEditingPlan(null)}>
                <X className="h-4 w-4 text-slate-500" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                  Nombre del plan
                </label>
                <input
                  type="text"
                  value={editingPlan.name}
                  onChange={(e) => setEditingPlan({ ...editingPlan, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    Costo mensual (MXN)
                  </label>
                  <input
                    type="number"
                    value={editingPlan.monthlyPrice}
                    onChange={(e) =>
                      setEditingPlan({
                        ...editingPlan,
                        monthlyPrice: Number(e.target.value) || 0,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    Subtítulo / Tagline
                  </label>
                  <input
                    type="text"
                    value={editingPlan.tagline}
                    onChange={(e) => setEditingPlan({ ...editingPlan, tagline: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                  Beneficios (uno por línea)
                </label>
                <textarea
                  rows={5}
                  value={editingPlan.benefits.join('\n')}
                  onChange={(e) =>
                    setEditingPlan({
                      ...editingPlan,
                      benefits: e.target.value
                        .split('\n')
                        .map((line) => line.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingPlan(null)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-500"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  onUpdateMembership(editingPlan);
                  setEditingPlan(null);
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white"
              >
                <Sparkles className="h-3.5 w-3.5" /> Publicar en Club Animalia
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CARNET DIGITAL & EXPEDIENTE CLÍNICO */}
      {selectedClientForRecord && (
        <PetMedicalRecordModal
          client={
            clients.find((c) => c.id === selectedClientForRecord.id) ??
            selectedClientForRecord
          }
          onClose={() => setSelectedClientForRecord(null)}
          onUpdateClient={(updated) => {
            onUpdateClient(updated);
            setSelectedClientForRecord(updated);
          }}
        />
      )}

      {/* MODAL NUEVO MOVIMIENTO FINANCIERO */}
      {newFinanceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onAddFinance({
                id: `fin-${Date.now()}`,
                concept: financeConcept,
                channel: newFinanceModal === 'ingreso' ? 'Tienda / Farmacia' : 'Gasto Operativo',
                type: newFinanceModal,
                amount: Number(financeAmount) || 0,
                date: todayISO,
              });
              setFinanceConcept('');
              setFinanceAmount('');
              setNewFinanceModal(null);
            }}
            className="w-full max-w-sm rounded-2xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-white"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <h3 className="text-sm font-extrabold capitalize">
                Registrar {newFinanceModal}
              </h3>
              <button type="button" onClick={() => setNewFinanceModal(null)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <input
                required
                placeholder="Concepto"
                value={financeConcept}
                onChange={(e) => setFinanceConcept(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
              />
              <input
                required
                type="number"
                placeholder="Monto en MXN"
                value={financeAmount}
                onChange={(e) => setFinanceAmount(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white dark:bg-teal-500 dark:text-slate-950"
            >
              Guardar Movimiento
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
