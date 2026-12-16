'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { FileText, Plus, Printer, Receipt, Trash2, X } from 'lucide-react';
import {
  ClientPet,
  InvoiceDocType,
  InvoiceItem,
  InvoiceRecord,
  PaymentMethod,
  Product,
} from './types';
import { getTodayISO } from './initialData';

export interface BillingPrefill {
  clientName: string;
  petName: string;
  serviceName: string;
  unitPrice: number;
}

interface BillingTicketsPanelProps {
  invoices: InvoiceRecord[];
  clients: ClientPet[];
  products: Product[];
  prefill?: BillingPrefill | null;
  onClearPrefill?: () => void;
  onIssueInvoice: (invoice: InvoiceRecord) => void;
}

export default function BillingTicketsPanel({
  invoices,
  clients,
  products,
  prefill,
  onClearPrefill,
  onIssueInvoice,
}: BillingTicketsPanelProps) {
  const [filterType, setFilterType] = useState<'todos' | InvoiceDocType>('todos');
  const [previewDoc, setPreviewDoc] = useState<InvoiceRecord | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  // Form state
  const [docType, setDocType] = useState<InvoiceDocType>('ticket');
  const [clientName, setClientName] = useState('Público en General');
  const [petName, setPetName] = useState('');
  const [rfc, setRfc] = useState('XAXX010101000');
  const [cfdiUse, setCfdiUse] = useState('G03 - Gastos en general');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Tarjeta');
  const [items, setItems] = useState<InvoiceItem[]>([
    { description: 'Consulta Médica General', qty: 1, unitPrice: 300 },
  ]);

  useEffect(() => {
    if (!prefill) return;
    const timer = window.setTimeout(() => {
      setClientName(prefill.clientName);
      setPetName(prefill.petName);
      setItems([{ description: prefill.serviceName, qty: 1, unitPrice: prefill.unitPrice }]);
      setCreateOpen(true);
      onClearPrefill?.();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [prefill, onClearPrefill]);

  const filtered = useMemo(
    () =>
      filterType === 'todos'
        ? invoices
        : invoices.filter((inv) => inv.docType === filterType),
    [invoices, filterType],
  );

  const totalCobrado = invoices
    .filter((i) => i.status !== 'cancelada')
    .reduce((sum, i) => sum + i.total, 0);
  const countTickets = invoices.filter((i) => i.docType === 'ticket').length;
  const countCfdi = invoices.filter((i) => i.docType === 'cfdi').length;

  const draftTotal = items.reduce((sum, it) => sum + it.qty * it.unitPrice, 0);
  const draftSubtotal = Number((draftTotal / 1.16).toFixed(2));
  const draftIva = Number((draftTotal - draftSubtotal).toFixed(2));

  const addQuickItem = (description: string, unitPrice: number, productId?: string) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.description === description);
      if (idx >= 0) {
        return prev.map((it, i) => (i === idx ? { ...it, qty: it.qty + 1 } : it));
      }
      return [...prev, { description, qty: 1, unitPrice, productId }];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const nextNum = invoices.length + 42;
    const folio =
      docType === 'ticket'
        ? `TKT-${String(nextNum).padStart(4, '0')}`
        : `FAC-${String(nextNum).padStart(4, '0')}`;

    const record: InvoiceRecord = {
      id: `inv-${folio}`,
      folio,
      docType,
      clientName: clientName.trim() || 'Público en General',
      petName: petName.trim() || undefined,
      rfc: docType === 'cfdi' ? rfc.toUpperCase().trim() : undefined,
      cfdiUse: docType === 'cfdi' ? cfdiUse : undefined,
      paymentMethod,
      items,
      subtotal: draftSubtotal,
      iva: draftIva,
      total: draftTotal,
      date: getTodayISO(0),
      status: docType === 'cfdi' ? 'timbrada' : 'pagado',
    };

    onIssueInvoice(record);
    setCreateOpen(false);
    setPreviewDoc(record);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Facturación CFDI 4.0 & Tickets POS
          </h2>
          <p className="text-xs text-slate-500">
            Cobra consultas, vacunas o tienda, genera tickets térmicos o facturas SAT y descuenta
            stock automático.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-teal-600 dark:bg-teal-500 dark:text-slate-950"
        >
          <Plus className="h-4 w-4" /> Nuevo Ticket / Factura
        </button>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/30">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            Total Cobrado / Facturado
          </p>
          <p className="mt-1 text-2xl font-black text-emerald-900 dark:text-white">
            ${totalCobrado.toLocaleString('es-MX')} MXN
          </p>
        </div>
        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-800/50 dark:bg-sky-950/30">
          <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">Tickets POS</p>
          <p className="mt-1 text-2xl font-black text-sky-900 dark:text-white">{countTickets}</p>
        </div>
        <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 dark:border-violet-800/50 dark:bg-violet-950/30">
          <p className="text-xs font-semibold text-violet-700 dark:text-violet-300">
            Facturas CFDI 4.0 Timbradas
          </p>
          <p className="mt-1 text-2xl font-black text-violet-900 dark:text-white">{countCfdi}</p>
        </div>
      </div>

      {/* Filtros */}
      <div className="flex gap-2">
        {(
          [
            { id: 'todos', label: 'Todos' },
            { id: 'ticket', label: 'Tickets POS' },
            { id: 'cfdi', label: 'Facturas CFDI 4.0' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterType(tab.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              filterType === tab.id
                ? 'bg-slate-900 text-white dark:bg-teal-500 dark:text-slate-950'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-[11px] uppercase text-slate-500 dark:bg-slate-800/80 dark:text-slate-300">
            <tr>
              <th className="px-4 py-3">Folio / Tipo</th>
              <th className="px-4 py-3">Cliente / Mascota</th>
              <th className="px-4 py-3">Pago</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3 text-right">Comprobante</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-white/10">
            {filtered.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50/70 dark:hover:bg-white/5">
                <td className="px-4 py-3">
                  <p className="font-extrabold text-slate-900 dark:text-white">{inv.folio}</p>
                  <p className="text-[10px] font-semibold uppercase text-slate-500">
                    {inv.docType === 'cfdi' ? `CFDI 4.0 • ${inv.rfc}` : 'Ticket POS'}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <p className="font-bold text-slate-900 dark:text-white">{inv.clientName}</p>
                  {inv.petName && <p className="text-[11px] text-slate-500">🐾 {inv.petName}</p>}
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                  {inv.paymentMethod}
                </td>
                <td className="px-4 py-3 font-extrabold text-teal-600 dark:text-teal-400">
                  ${inv.total.toLocaleString('es-MX')} MXN
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      inv.status === 'timbrada'
                        ? 'bg-violet-100 text-violet-800'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(inv)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 font-bold text-slate-800 hover:bg-teal-600 hover:text-white dark:bg-slate-800 dark:text-slate-200"
                  >
                    {inv.docType === 'cfdi' ? (
                      <FileText className="h-3.5 w-3.5" />
                    ) : (
                      <Receipt className="h-3.5 w-3.5" />
                    )}
                    Ver / Imprimir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL NUEVO TICKET / FACTURA */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-slate-100"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Emitir Ticket o Factura CFDI 4.0
              </h3>
              <button type="button" onClick={() => setCreateOpen(false)}>
                <X className="h-4 w-4 text-slate-500" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDocType('ticket')}
                  className={`rounded-xl border py-2.5 font-bold ${
                    docType === 'ticket'
                      ? 'border-teal-600 bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300'
                      : 'border-slate-200 dark:border-white/10'
                  }`}
                >
                  🧾 Ticket POS Rápido
                </button>
                <button
                  type="button"
                  onClick={() => setDocType('cfdi')}
                  className={`rounded-xl border py-2.5 font-bold ${
                    docType === 'cfdi'
                      ? 'border-violet-600 bg-violet-50 text-violet-800 dark:bg-violet-950/40 dark:text-violet-300'
                      : 'border-slate-200 dark:border-white/10'
                  }`}
                >
                  🏛️ Factura CFDI 4.0 (SAT)
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-semibold">Cliente</label>
                  <select
                    value={clientName}
                    onChange={(e) => {
                      const val = e.target.value;
                      setClientName(val);
                      const found = clients.find((c) => c.ownerName === val);
                      if (found) setPetName(found.petName);
                    }}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="Público en General">Público en General</option>
                    {clients.map((c) => (
                      <option key={c.id} value={c.ownerName}>
                        {c.ownerName} ({c.petName})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Mascota (opcional)</label>
                  <input
                    type="text"
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    placeholder="Ej. Max"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Método de pago</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="Tarjeta">Tarjeta</option>
                    <option value="Efectivo">Efectivo</option>
                    <option value="Transferencia">Transferencia</option>
                  </select>
                </div>
              </div>

              {docType === 'cfdi' && (
                <div className="grid gap-3 rounded-xl bg-violet-50/70 p-3 dark:bg-violet-950/30 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-semibold">RFC del Receptor</label>
                    <input
                      required
                      value={rfc}
                      onChange={(e) => setRfc(e.target.value)}
                      placeholder="RFC a 12 o 13 posiciones"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 uppercase text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Uso de CFDI</label>
                    <select
                      value={cfdiUse}
                      onChange={(e) => setCfdiUse(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                    >
                      <option value="G03 - Gastos en general">G03 - Gastos en general</option>
                      <option value="G01 - Adquisición de mercancías">
                        G01 - Adquisición de mercancías
                      </option>
                      <option value="S01 - Sin efectos fiscales">S01 - Sin efectos fiscales</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Botones rápidos de servicios y productos */}
              <div>
                <p className="mb-1.5 font-semibold text-slate-600 dark:text-slate-300">
                  Agregar concepto rápido (descuenta stock en productos):
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => addQuickItem('Consulta Médica General', 300)}
                    className="rounded-lg bg-sky-100 px-2.5 py-1 text-[11px] font-bold text-sky-800"
                  >
                    + Consulta ($300)
                  </button>
                  <button
                    type="button"
                    onClick={() => addQuickItem('Baño y Estética Completa', 450)}
                    className="rounded-lg bg-purple-100 px-2.5 py-1 text-[11px] font-bold text-purple-800"
                  >
                    + Estética ($450)
                  </button>
                  {products.slice(0, 4).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() =>
                        addQuickItem(p.name, p.offerPrice ?? p.price, p.id)
                      }
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                    >
                      + {p.name.split('(')[0].trim()} (${p.offerPrice ?? p.price})
                    </button>
                  ))}
                </div>
              </div>

              {/* Conceptos agregados */}
              <div className="space-y-1.5 rounded-xl border border-slate-200 p-3 dark:border-white/10">
                {items.map((it, idx) => (
                  <div key={`${it.description}-${idx}`} className="flex items-center justify-between">
                    <span>
                      <strong>{it.qty}x</strong> {it.description}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="font-bold">
                        ${(it.qty * it.unitPrice).toLocaleString('es-MX')}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setItems((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                <div className="border-t border-slate-200 pt-2 text-right dark:border-white/10">
                  <p className="text-[11px] text-slate-500">
                    Subtotal: ${draftSubtotal.toLocaleString('es-MX')} • IVA (16%): $
                    {draftIva.toLocaleString('es-MX')}
                  </p>
                  <p className="text-base font-black text-teal-600">
                    Total: ${draftTotal.toLocaleString('es-MX')} MXN
                  </p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-teal-600 py-3 text-xs font-bold text-white hover:bg-teal-500"
            >
              {docType === 'cfdi'
                ? 'Timbrar Factura CFDI 4.0 y Registrar Ingreso'
                : 'Emitir Ticket POS y Registrar Ingreso'}
            </button>
          </form>
        </div>
      )}

      {/* MODAL VISTA PREVIA TICKET / FACTURA */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-3">
              <div>
                <p className="text-sm font-black">VETERINARIA ANIMALIA</p>
                <p className="text-[11px] text-slate-500">
                  {previewDoc.docType === 'cfdi'
                    ? 'COMPROBANTE FISCAL DIGITAL (CFDI 4.0)'
                    : 'TICKET DE VENTA POS'}
                </p>
              </div>
              <button type="button" onClick={() => setPreviewDoc(null)}>
                <X className="h-4 w-4 text-slate-500" />
              </button>
            </div>

            <div className="mt-3 space-y-1 text-[11px]">
              <p>
                <strong>Folio:</strong> {previewDoc.folio}
              </p>
              <p>
                <strong>Fecha:</strong> {previewDoc.date}
              </p>
              <p>
                <strong>Cliente:</strong> {previewDoc.clientName}{' '}
                {previewDoc.petName ? `(🐾 ${previewDoc.petName})` : ''}
              </p>
              {previewDoc.rfc && (
                <p>
                  <strong>RFC:</strong> {previewDoc.rfc} • {previewDoc.cfdiUse}
                </p>
              )}
              <p>
                <strong>Forma de pago:</strong> {previewDoc.paymentMethod}
              </p>
            </div>

            <div className="my-3 space-y-1.5 border-y border-dashed border-slate-300 py-3 text-[11px]">
              {previewDoc.items.map((it, idx) => (
                <div key={`${it.description}-${idx}`} className="flex justify-between gap-2">
                  <span>
                    {it.qty}x {it.description}
                  </span>
                  <span className="font-bold">
                    ${(it.qty * it.unitPrice).toLocaleString('es-MX')}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-0.5 text-right text-xs">
              <p className="text-slate-500">
                Subtotal: ${previewDoc.subtotal.toLocaleString('es-MX')}
              </p>
              <p className="text-slate-500">IVA 16%: ${previewDoc.iva.toLocaleString('es-MX')}</p>
              <p className="text-base font-black">
                TOTAL: ${previewDoc.total.toLocaleString('es-MX')} MXN
              </p>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white"
              >
                <Printer className="h-3.5 w-3.5" /> Imprimir / PDF
              </button>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
