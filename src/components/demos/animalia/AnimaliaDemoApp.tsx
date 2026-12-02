'use client';

import React, { useEffect, useState } from 'react';
import { Eye, RotateCcw, ShieldCheck } from 'lucide-react';
import AdminDashboard from './AdminDashboard';
import PublicStorefront from './PublicStorefront';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_CLIENTS,
  INITIAL_FINANCES,
  INITIAL_INVOICES,
  INITIAL_PRODUCTS,
  MEMBERSHIP_PLANS,
  getTodayISO,
} from './initialData';
import {
  Appointment,
  ClientPet,
  FinanceEntry,
  InvoiceRecord,
  MembershipTierId,
  Product,
} from './types';

const STORAGE_KEY = 'animalia_demo_state_v2';

interface StoredState {
  products: Product[];
  clients: ClientPet[];
  appointments: Appointment[];
  finances: FinanceEntry[];
  invoices: InvoiceRecord[];
}

export default function AnimaliaDemoApp() {
  const [mode, setMode] = useState<'public' | 'admin'>('public');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [clients, setClients] = useState<ClientPet[]>(INITIAL_CLIENTS);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [finances, setFinances] = useState<FinanceEntry[]>(INITIAL_FINANCES);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredState>;
        if (parsed.products?.length) setProducts(parsed.products);
        if (parsed.clients?.length) setClients(parsed.clients);
        if (parsed.appointments?.length) setAppointments(parsed.appointments);
        if (parsed.finances?.length) setFinances(parsed.finances);
        if (parsed.invoices?.length) setInvoices(parsed.invoices);
      }
    } catch {
      // Ignora estado corrupto y usa los datos iniciales
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredState = { products, clients, appointments, finances, invoices };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Si el usuario sube una imagen muy grande para localStorage, mantenemos el estado en memoria
    }
  }, [hydrated, products, clients, appointments, finances, invoices]);

  const handleBookFromAI = (apt: Omit<Appointment, 'id' | 'status' | 'bookedByAI'>) => {
    const newApt: Appointment = {
      ...apt,
      id: `apt-ai-${Date.now()}`,
      status: 'pendiente',
      bookedByAI: true,
    };
    setAppointments((prev) => [newApt, ...prev]);

    // Registra también al cliente si aún no existe
    setClients((prev) => {
      const exists = prev.some(
        (c) =>
          c.ownerName.toLowerCase() === apt.clientName.toLowerCase() &&
          c.petName.toLowerCase() === apt.petName.toLowerCase(),
      );
      if (exists) return prev;
      return [
        {
          id: `cli-${Date.now()}`,
          ownerName: apt.clientName,
          phone: apt.phone,
          email: '',
          petName: apt.petName,
          species: apt.petSpecies,
          breed: 'Por confirmar',
          age: 'Por confirmar',
          membershipId: 'ninguna',
          membershipStatus: 'inactiva',
          lastVisit: getTodayISO(0),
          active: true,
        },
        ...prev,
      ];
    });
  };

  const handleResetDemo = () => {
    setProducts(INITIAL_PRODUCTS);
    setClients(INITIAL_CLIENTS);
    setAppointments(INITIAL_APPOINTMENTS);
    setFinances(INITIAL_FINANCES);
    setInvoices(INITIAL_INVOICES);
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleIssueInvoice = (invoice: InvoiceRecord) => {
    setInvoices((prev) => [invoice, ...prev]);
    setFinances((prev) => [
      {
        id: `fin-inv-${Date.now()}`,
        concept: `${invoice.folio} • ${invoice.clientName}${invoice.petName ? ` (${invoice.petName})` : ''}`,
        channel: 'Tienda / Farmacia',
        type: 'ingreso',
        amount: invoice.total,
        date: invoice.date,
      },
      ...prev,
    ]);
    // Descuenta stock automáticamente de los productos cobrados
    setProducts((prev) =>
      prev.map((p) => {
        const soldQty = invoice.items
          .filter((item) => item.productId === p.id)
          .reduce((sum, item) => sum + item.qty, 0);
        if (soldQty === 0) return p;
        return { ...p, stock: Math.max(0, p.stock - soldQty) };
      }),
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      {/* BARRA SUPERIOR DE DEMO */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 shadow-md backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/85">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            Demo Interactivo • Paso 1
          </p>
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            Veterinaria Animalia — Tienda + Agente IA 24/7 + Admin SaaS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('public')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                mode === 'public'
                  ? 'bg-white text-slate-900 shadow dark:bg-teal-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Vista Cliente / Tienda
            </button>
            <button
              type="button"
              onClick={() => setMode('admin')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                mode === 'admin'
                  ? 'bg-slate-900 text-white shadow dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Modo Administrador
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            title="Restaurar datos de ejemplo"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar demo
          </button>
        </div>
      </div>

      {mode === 'public' ? (
        <PublicStorefront
          products={products}
          memberships={MEMBERSHIP_PLANS}
          appointments={appointments}
          onBookAppointment={handleBookFromAI}
          onSelectMembership={(planId: MembershipTierId) => {
            const plan = MEMBERSHIP_PLANS.find((m) => m.id === planId);
            if (!plan) return;
            setFinances((prev) => [
              {
                id: `fin-${Date.now()}`,
                concept: `Solicitud ${plan.name} (Demo)`,
                channel: 'Membresías',
                type: 'ingreso',
                amount: plan.monthlyPrice,
                date: getTodayISO(0),
              },
              ...prev,
            ]);
          }}
          onSwitchToAdmin={() => setMode('admin')}
        />
      ) : (
        <AdminDashboard
          products={products}
          clients={clients}
          appointments={appointments}
          memberships={MEMBERSHIP_PLANS}
          finances={finances}
          invoices={invoices}
          onUpdateProduct={(updated) =>
            setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
          }
          onAddProduct={(created) => setProducts((prev) => [created, ...prev])}
          onUpdateAppointment={(updated) =>
            setAppointments((prev) => prev.map((a) => (a.id === updated.id ? updated : a)))
          }
          onAddAppointment={(created) => setAppointments((prev) => [created, ...prev])}
          onAddClient={(created) => setClients((prev) => [created, ...prev])}
          onUpdateClient={(updated) =>
            setClients((prev) => prev.map((c) => (c.id === updated.id ? updated : c)))
          }
          onAddFinance={(created) => setFinances((prev) => [created, ...prev])}
          onIssueInvoice={handleIssueInvoice}
        />
      )}
    </div>
  );
}
