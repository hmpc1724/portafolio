'use client';

import React, { useEffect, useState } from 'react';
import { Eye, LogOut, RotateCcw, ShieldCheck, UserCheck } from 'lucide-react';
import AdminDashboard from './AdminDashboard';
import AuthScreen, { DemoSessionRole } from './AuthScreen';
import PublicStorefront from './PublicStorefront';
import { StripeCheckoutPayload } from './StripeCheckoutModal';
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
  MembershipPlan,
  MembershipTierId,
  Product,
} from './types';

const STORAGE_KEY = 'animalia_demo_state_v4';

interface StoredState {
  products: Product[];
  clients: ClientPet[];
  appointments: Appointment[];
  finances: FinanceEntry[];
  invoices: InvoiceRecord[];
  memberships: MembershipPlan[];
}

export default function AnimaliaDemoApp() {
  const [session, setSession] = useState<DemoSessionRole | null>(null);
  const [mode, setMode] = useState<'public' | 'admin'>('public');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [clients, setClients] = useState<ClientPet[]>(INITIAL_CLIENTS);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [finances, setFinances] = useState<FinanceEntry[]>(INITIAL_FINANCES);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [memberships, setMemberships] = useState<MembershipPlan[]>(MEMBERSHIP_PLANS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<StoredState>;
          if (parsed.products?.length) setProducts(parsed.products);
          if (parsed.clients?.length) setClients(parsed.clients);
          if (parsed.appointments?.length) setAppointments(parsed.appointments);
          if (parsed.finances?.length) setFinances(parsed.finances);
          if (parsed.invoices?.length) setInvoices(parsed.invoices);
          if (parsed.memberships?.length) setMemberships(parsed.memberships);
        }
      } catch {
        // Ignora estado corrupto y usa los datos iniciales
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredState = {
        products,
        clients,
        appointments,
        finances,
        invoices,
        memberships,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Si el usuario sube una imagen muy grande para localStorage, mantenemos el estado en memoria
    }
  }, [hydrated, products, clients, appointments, finances, invoices, memberships]);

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
    setMemberships(MEMBERSHIP_PLANS);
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

  const handleLogin = (nextSession: DemoSessionRole) => {
    setSession(nextSession);
    setMode(nextSession.type === 'admin' ? 'admin' : 'public');
  };

  if (!session) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      {/* BARRA SUPERIOR DE DEMO */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 shadow-md backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/85">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              Veterinaria Animalia • Sesión Activa
            </p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {session.type === 'admin' && `🛡️ Admin: ${session.label}`}
              {session.type === 'user' && `🐾 Cliente: ${session.label} (${session.membership})`}
              {session.type === 'visitor' && '👀 Modo Visitante (Sin registro)'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {session.type === 'admin' ? (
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
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-teal-50 px-3 py-2 text-xs font-bold text-teal-800 dark:bg-teal-950/50 dark:text-teal-300">
              {session.type === 'user' ? (
                <UserCheck className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
              {session.type === 'user' ? 'Miembro Activo' : 'Visitante'}
            </span>
          )}

          <button
            type="button"
            onClick={() => setSession(null)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <LogOut className="h-3.5 w-3.5" />
            Cambiar perfil / Salir
          </button>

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
          memberships={memberships}
          appointments={appointments}
          onBookAppointment={handleBookFromAI}
          onStripeCheckoutSuccess={(payerName, _payerEmail, paid: StripeCheckoutPayload) => {
            const total = paid.amountMxn;
            const subtotal = Number((total / 1.16).toFixed(2));
            const iva = Number((total - subtotal).toFixed(2));
            const folio = `STR-${String(invoices.length + 42).padStart(4, '0')}`;

            setInvoices((prev) => [
              {
                id: `inv-str-${Date.now()}`,
                folio,
                docType: 'ticket',
                clientName: payerName,
                paymentMethod: 'Tarjeta',
                items: paid.items,
                subtotal,
                iva,
                total,
                date: getTodayISO(0),
                status: 'pagado',
              },
              ...prev,
            ]);

            setFinances((prev) => [
              {
                id: `fin-str-${Date.now()}`,
                concept: `Stripe • ${paid.title} (${payerName})`,
                channel: paid.kind === 'membresia' ? 'Membresías' : 'Tienda / Farmacia',
                type: 'ingreso',
                amount: total,
                date: getTodayISO(0),
              },
              ...prev,
            ]);

            if (paid.kind === 'carrito') {
              setProducts((prev) =>
                prev.map((p) => {
                  const soldQty = paid.items
                    .filter((item) => item.productId === p.id)
                    .reduce((sum, item) => sum + item.qty, 0);
                  if (soldQty === 0) return p;
                  return { ...p, stock: Math.max(0, p.stock - soldQty) };
                }),
              );
            }
          }}
          onSwitchToAdmin={() => {
            if (session.type === 'admin') {
              setMode('admin');
            } else {
              setSession(null);
            }
          }}
        />
      ) : (
        <AdminDashboard
          products={products}
          clients={clients}
          appointments={appointments}
          memberships={memberships}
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
          onUpdateMembership={(updated) =>
            setMemberships((prev) => prev.map((m) => (m.id === updated.id ? updated : m)))
          }
        />
      )}
    </div>
  );
}
