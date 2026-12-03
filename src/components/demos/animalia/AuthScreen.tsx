'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Eye,
  KeyRound,
  Lock,
  PawPrint,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { CLINIC_OWNER_NAME, CLINIC_WHATSAPP } from './initialData';

export type DemoSessionRole =
  | { type: 'visitor'; label: string }
  | { type: 'user'; label: string; email: string; petName: string; membership: string }
  | { type: 'admin'; label: string; email: string };

interface AuthScreenProps {
  onLogin: (session: DemoSessionRole) => void;
}

export default function AuthScreen({ onLogin }: AuthScreenProps) {
  const [tab, setTab] = useState<'admin' | 'user'>('admin');

  // Admin login state
  const [adminEmail, setAdminEmail] = useState('tiare@animalia.mx');
  const [adminPass, setAdminPass] = useState('animalia2026');
  const [adminError, setAdminError] = useState('');

  // User login state
  const [userEmail, setUserEmail] = useState('sofia.mendoza@gmail.com');
  const [userPass, setUserPass] = useState('max2026');
  const [userError, setUserError] = useState('');

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      adminEmail.trim().toLowerCase() === 'tiare@animalia.mx' &&
      adminPass === 'animalia2026'
    ) {
      setAdminError('');
      onLogin({
        type: 'admin',
        label: CLINIC_OWNER_NAME,
        email: adminEmail.trim(),
      });
      return;
    }
    setAdminError('Credenciales incorrectas. Usa tiare@animalia.mx / animalia2026');
  };

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userEmail.trim() || !userPass.trim()) {
      setUserError('Ingresa tu correo y contraseña.');
      return;
    }
    setUserError('');
    onLogin({
      type: 'user',
      label: userEmail.includes('sofia') ? 'Sofía Mendoza' : userEmail.split('@')[0],
      email: userEmail.trim(),
      petName: 'Max',
      membership: 'Club Bienestar',
    });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-white/40 bg-white/85 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90">
        <div className="grid md:grid-cols-12">
          {/* Columna izquierda: Bienvenida & Entrada como Visitante */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-teal-600 via-sky-700 to-slate-900 p-8 text-white md:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold">
                <PawPrint className="h-3.5 w-3.5 text-amber-300" />
                Clínica, Farmacia &amp; Pet Shop
              </div>
              <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                Veterinaria{' '}
                <span className="text-amber-300">Animalia</span>
              </h1>
              <p className="mt-1.5 text-sm font-bold text-sky-100">
                Portal Integral Clínica, Tienda &amp; IA 24/7
              </p>
              <p className="mt-2 text-xs leading-relaxed text-sky-100/90">
                Atención directa: {CLINIC_WHATSAPP}. Selecciona cómo deseas ingresar al sistema o
                explora la tienda pública sin registrarte.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
                ¿Solo quieres ver el catálogo o agendar?
              </p>
              <button
                type="button"
                onClick={() => onLogin({ type: 'visitor', label: 'Visitante' })}
                className="flex w-full items-center justify-between rounded-2xl bg-amber-400 px-4 py-3.5 text-xs font-extrabold text-slate-950 shadow-lg transition hover:bg-amber-300"
              >
                <span className="flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Entrar como Visitante
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-[11px] text-sky-200/85">
                Acceso libre a Farmacia, Vacunas, Pet Shop, Membresías y Agente IA 24/7.
              </p>
            </div>
          </div>

          {/* Columna derecha: Login Administrador / Usuario */}
          <div className="p-7 sm:p-9 md:col-span-7">
            <div className="inline-flex w-full rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setTab('admin')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition ${
                  tab === 'admin'
                    ? 'bg-slate-900 text-white shadow dark:bg-sky-500 dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                Administrador ({CLINIC_OWNER_NAME})
              </button>
              <button
                type="button"
                onClick={() => setTab('user')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition ${
                  tab === 'user'
                    ? 'bg-teal-600 text-white shadow'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <UserCheck className="h-4 w-4" />
                Usuario / Cliente
              </button>
            </div>

            {tab === 'admin' ? (
              <form onSubmit={handleAdminSubmit} className="mt-6 space-y-4">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Acceso Administrativo
                  </h2>
                  <p className="text-xs text-slate-500">
                    Control de citas, clientes, carnet clínico, precios, fotos y facturación CFDI.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                      Correo de Administrador
                    </label>
                    <input
                      type="email"
                      required
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                      Contraseña
                    </label>
                    <div className="relative">
                      <Lock className="absolute top-3 left-3.5 h-4 w-4 text-slate-400" />
                      <input
                        type="password"
                        required
                        value={adminPass}
                        onChange={(e) => setAdminPass(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-3.5 pl-10 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                  </div>
                </div>

                {adminError && (
                  <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                    {adminError}
                  </p>
                )}

                <div className="rounded-xl bg-sky-50 px-3.5 py-2.5 text-[11px] text-sky-900 dark:bg-sky-950/40 dark:text-sky-200">
                  <span className="inline-flex items-center gap-1 font-bold">
                    <KeyRound className="h-3.5 w-3.5" /> Credenciales Demo listas:
                  </span>{' '}
                  <code>tiare@animalia.mx</code> / <code>animalia2026</code>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-slate-900 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-teal-600 dark:bg-sky-500 dark:text-slate-950"
                >
                  Entrar al Panel Administrador
                </button>
              </form>
            ) : (
              <form onSubmit={handleUserSubmit} className="mt-6 space-y-4">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Acceso Clientes &amp; Miembros
                  </h2>
                  <p className="text-xs text-slate-500">
                    Consulta tu membresía Club Animalia, aparta pedidos y agenda con tu historial.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                      Correo del Cliente
                    </label>
                    <input
                      type="email"
                      required
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                      Contraseña
                    </label>
                    <div className="relative">
                      <Lock className="absolute top-3 left-3.5 h-4 w-4 text-slate-400" />
                      <input
                        type="password"
                        required
                        value={userPass}
                        onChange={(e) => setUserPass(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-3.5 pl-10 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                  </div>
                </div>

                {userError && (
                  <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                    {userError}
                  </p>
                )}

                <div className="rounded-xl bg-teal-50 px-3.5 py-2.5 text-[11px] text-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
                  <span className="inline-flex items-center gap-1 font-bold">
                    <KeyRound className="h-3.5 w-3.5" /> Cliente Demo prellenado:
                  </span>{' '}
                  <code>sofia.mendoza@gmail.com</code> (Dueña de Max • Club Bienestar)
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-teal-600 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-teal-500"
                >
                  Entrar como Cliente
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
