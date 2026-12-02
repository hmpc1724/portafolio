'use client';

import React, { useState } from 'react';
import { CheckCircle2, CreditCard, Lock, ShieldCheck, X } from 'lucide-react';

export interface StripeCheckoutPayload {
  title: string;
  subtitle: string;
  amountMxn: number;
  kind: 'carrito' | 'membresia';
  items: { description: string; qty: number; unitPrice: number; productId?: string }[];
  membershipId?: string;
}

interface StripeCheckoutModalProps {
  payload: StripeCheckoutPayload;
  onClose: () => void;
  onPaymentSuccess: (payerName: string, payerEmail: string, payload: StripeCheckoutPayload) => void;
}

export default function StripeCheckoutModal({
  payload,
  onClose,
  onPaymentSuccess,
}: StripeCheckoutModalProps) {
  const [name, setName] = useState('Sofía Mendoza');
  const [email, setEmail] = useState('sofia.mendoza@gmail.com');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('08/28');
  const [cvc, setCvc] = useState('424');
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setDone(true);
      onPaymentSuccess(name.trim() || 'Cliente Stripe', email.trim(), payload);
    }, 850);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-white">
        {/* Header estilo Stripe */}
        <div className="flex items-center justify-between bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-600 px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
              <CreditCard className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider opacity-85">
                Stripe Checkout Seguro
              </p>
              <p className="text-sm font-extrabold">Veterinaria Animalia</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-white/80 hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {done ? (
          <div className="space-y-4 p-7 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              ¡Pago Aprobado con Stripe!
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Se cobraron <strong>${payload.amountMxn.toLocaleString('es-MX')} MXN</strong> por{' '}
              <strong>{payload.title}</strong>. El ticket y el ingreso ya se reflejaron en el Modo
              Administrador.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl bg-slate-900 py-3 text-xs font-bold text-white hover:bg-teal-600 dark:bg-teal-500 dark:text-slate-950"
            >
              Continuar en la tienda
            </button>
          </div>
        ) : (
          <form onSubmit={handlePay} className="space-y-4 p-6 text-xs">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-slate-800/70">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-extrabold text-slate-900 dark:text-white">{payload.title}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-300">
                    {payload.subtitle}
                  </p>
                </div>
                <p className="text-lg font-black text-indigo-600 dark:text-cyan-400">
                  ${payload.amountMxn.toLocaleString('es-MX')} MXN
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                  Nombre del titular
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                  Correo para recibo Stripe
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                  Número de tarjeta
                </label>
                <div className="relative">
                  <CreditCard className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
                  <input
                    required
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 font-mono text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    Vigencia (MM/AA)
                  </label>
                  <input
                    required
                    type="text"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    CVC
                  </label>
                  <input
                    required
                    type="text"
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-3 text-xs font-extrabold text-white shadow-lg transition hover:opacity-95 disabled:opacity-60"
            >
              <Lock className="h-3.5 w-3.5" />
              {processing
                ? 'Procesando pago con Stripe...'
                : `Pagar $${payload.amountMxn.toLocaleString('es-MX')} MXN con Stripe`}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              Pago encriptado procesado por Stripe (Modo Demo Seguro).
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
