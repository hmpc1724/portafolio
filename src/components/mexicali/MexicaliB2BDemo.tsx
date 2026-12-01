'use client';

import React, { useState } from 'react';
import {
  Factory,
  Globe,
  ShieldCheck,
  FileCheck2,
  Send,
  CheckCircle2,
  Package,
  Truck,
  Building2,
} from 'lucide-react';

interface IndustrialProduct {
  sku: string;
  nameEs: string;
  nameEn: string;
  spec: string;
  unitPriceUsd: number;
  moq: number;
}

const CATALOG: IndustrialProduct[] = [
  {
    sku: 'BP-ESD-400',
    nameEs: 'Charola Antiestática ESD para Electrónica/Médica',
    nameEn: 'Cleanroom ESD Thermoformed Tray (Medical/Electronics)',
    spec: 'ISO Class 7 • RoHS • Custom CAD',
    unitPriceUsd: 2.4,
    moq: 500,
  },
  {
    sku: 'BP-PAL-HT',
    nameEs: 'Tarima Tratada NIMF-15 Exportación EE. UU.',
    nameEn: 'ISPM-15 Heat-Treated Export Pallet (48x40)',
    spec: 'HT Certified • CTPAT Compliant',
    unitPriceUsd: 18.5,
    moq: 100,
  },
  {
    sku: 'MRO-PPE-90',
    nameEs: 'Kit Consumibles MRO & EPP Línea Ensamble',
    nameEn: 'Assembly Line MRO & PPE Safety Kit',
    spec: 'ANSI Z87.1 • Stock Local Palaco',
    unitPriceUsd: 14.0,
    moq: 50,
  },
];

const PARKS = [
  'Corredor Industrial Palaco',
  'Parque Industrial Mexicali (PIMSA)',
  'Parque Industrial El Vigía',
  'Zona Industrial Centinela',
];

export default function MexicaliB2BDemo() {
  const [lang, setLang] = useState<'en' | 'es'>('en');
  const [selectedSku, setSelectedSku] = useState<string>('BP-ESD-400');
  const [qty, setQty] = useState<number>(1000);
  const [park, setPark] = useState<string>(PARKS[0]);
  const [rfqSent, setRfqSent] = useState<boolean>(false);

  const isEn = lang === 'en';
  const item = CATALOG.find((c) => c.sku === selectedSku) ?? CATALOG[0];
  const estimatedUsd = Math.round(item.unitPriceUsd * qty);

  return (
    <div className="space-y-5 text-slate-100">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-slate-950 via-indigo-950/75 to-slate-900 border border-indigo-400/30">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 text-[11px] font-bold flex items-center gap-1">
              <Factory className="w-3 h-3" />
              IMMEX / Maquiladora Supplier • Mexicali
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              ISO 9001:2015 • CTPAT • CFDI 4.0
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
            BajaPac &amp; MRO Industrial Supply — B2B Portal
          </h3>
        </div>

        {/* ES / EN Switch */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950/80 border border-white/15">
          <Globe className="w-3.5 h-3.5 text-indigo-400 ml-1.5" />
          <button
            type="button"
            onClick={() => {
              setLang('en');
              setRfqSent(false);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              isEn ? 'bg-indigo-500 text-white shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            EN (US Corp)
          </button>
          <button
            type="button"
            onClick={() => {
              setLang('es');
              setRfqSent(false);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              !isEn ? 'bg-indigo-500 text-white shadow' : 'text-slate-300 hover:text-white'
            }`}
          >
            ES (Planta MXL)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Left: Technical Catalog */}
        <div className="lg:col-span-3 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-300">
            {isEn ? 'Technical Catalog & Spec Compliance' : 'Catálogo Técnico y Cumplimiento'}
          </p>
          <div className="space-y-2.5">
            {CATALOG.map((prod) => {
              const active = prod.sku === selectedSku;
              return (
                <button
                  key={prod.sku}
                  type="button"
                  onClick={() => {
                    setSelectedSku(prod.sku);
                    setQty(prod.moq * 2);
                    setRfqSent(false);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-indigo-500/20 border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.2)]'
                      : 'bg-slate-900/70 border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-indigo-400 shrink-0" />
                      <span className="text-xs font-mono text-indigo-300">{prod.sku}</span>
                      <span className="text-xs font-bold text-white">
                        {isEn ? prod.nameEn : prod.nameEs}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 flex items-center gap-2">
                      <FileCheck2 className="w-3.5 h-3.5 text-emerald-400" />
                      {prod.spec} • MOQ: {prod.moq} u.
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-black text-white">${prod.unitPriceUsd.toFixed(2)} USD</p>
                    <p className="text-[10px] text-slate-400">{isEn ? 'per unit' : 'por unidad'}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive RFQ Builder */}
        <div className="lg:col-span-2 p-4 rounded-2xl bg-slate-950/80 border border-indigo-400/30 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-indigo-400" />
                {isEn ? 'Instant RFQ Builder' : 'Cotizador RFQ Industrial'}
              </span>
              <span className="text-[11px] font-mono text-indigo-300">{item.sku}</span>
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">
                {isEn ? 'Delivery Industrial Park:' : 'Parque Industrial de Entrega:'}
              </label>
              <select
                value={park}
                onChange={(e) => {
                  setPark(e.target.value);
                  setRfqSent(false);
                }}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-indigo-400"
              >
                {PARKS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                <span>{isEn ? 'Order Volume:' : 'Volumen de Pedido:'}</span>
                <span className="font-bold text-indigo-300">{qty.toLocaleString()} units</span>
              </div>
              <input
                type="range"
                min={item.moq}
                max={item.moq * 10}
                step={item.moq}
                value={qty}
                onChange={(e) => {
                  setQty(Number(e.target.value));
                  setRfqSent(false);
                }}
                className="w-full accent-indigo-400 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <span className="text-xs text-slate-300 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-emerald-400" />
                {isEn ? 'Est. FOB Mexicali:' : 'Estimado FOB Mexicali:'}
              </span>
              <span className="text-lg font-black text-emerald-300">
                ${estimatedUsd.toLocaleString()} USD
              </span>
            </div>
          </div>

          {!rfqSent ? (
            <button
              type="button"
              onClick={() => setRfqSent(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer shadow-lg shadow-indigo-500/20"
            >
              <Send className="w-4 h-4" />
              {isEn ? 'Generate Formal RFQ + Spec Sheet' : 'Enviar RFQ Formal + Ficha Técnica'}
            </button>
          ) : (
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs">
              <p className="font-bold text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {isEn ? 'RFQ Dispatched to Plant & US Corp!' : '¡RFQ Generado para Compras!'}
              </p>
              <p className="text-[11px] text-slate-300 mt-1">
                {item.sku} × {qty.toLocaleString()} ({park}) — ${estimatedUsd.toLocaleString()} USD + CFDI 4.0.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
