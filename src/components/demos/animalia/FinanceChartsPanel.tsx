'use client';

import React, { useMemo } from 'react';
import { BarChart3, PieChart } from 'lucide-react';
import { FinanceEntry } from './types';

interface FinanceChartsPanelProps {
  finances: FinanceEntry[];
  totalIngresos: number;
  totalGastos: number;
  utilidad: number;
}

export default function FinanceChartsPanel({
  finances,
  totalIngresos,
  totalGastos,
  utilidad,
}: FinanceChartsPanelProps) {
  const marginPct =
    totalIngresos > 0 ? Math.round((utilidad / totalIngresos) * 100) : 0;

  const incomeEntries = useMemo(
    () => finances.filter((f) => f.type === 'ingreso'),
    [finances],
  );

  const avgTicket =
    incomeEntries.length > 0
      ? Math.round(totalIngresos / incomeEntries.length)
      : 0;

  // Desglose en vivo por canal
  const channelStats = useMemo(() => {
    const channels: {
      name: 'Consultas' | 'Estética' | 'Tienda / Farmacia' | 'Membresías';
      color: string;
    }[] = [
      { name: 'Consultas', color: 'bg-sky-500' },
      { name: 'Estética', color: 'bg-purple-500' },
      { name: 'Tienda / Farmacia', color: 'bg-teal-500' },
      { name: 'Membresías', color: 'bg-amber-500' },
    ];

    return channels.map((ch) => {
      const sum = incomeEntries
        .filter((f) => f.channel === ch.name)
        .reduce((acc, f) => acc + f.amount, 0);
      const pct = totalIngresos > 0 ? Math.round((sum / totalIngresos) * 100) : 0;
      return { ...ch, sum, pct };
    });
  }, [incomeEntries, totalIngresos]);

  // Tendencia 6 meses (5 meses históricos simulados + mes actual en vivo)
  const monthlyTrend = useMemo(() => {
    const now = new Date();
    const baseData = [
      { offset: -5, ingresos: 18500, gastos: 7200 },
      { offset: -4, ingresos: 21400, gastos: 8100 },
      { offset: -3, ingresos: 24900, gastos: 8900 },
      { offset: -2, ingresos: 27200, gastos: 9400 },
      { offset: -1, ingresos: 31800, gastos: 10200 },
    ];

    const history = baseData.map((item) => {
      const d = new Date(now.getFullYear(), now.getMonth() + item.offset, 1);
      const label = d
        .toLocaleDateString('es-MX', { month: 'short' })
        .replace('.', '')
        .toUpperCase();
      return { label, ingresos: item.ingresos, gastos: item.gastos, isCurrent: false };
    });

    const curLabel = now
      .toLocaleDateString('es-MX', { month: 'short' })
      .replace('.', '')
      .toUpperCase();

    return [
      ...history,
      {
        label: `${curLabel} (Hoy)`,
        ingresos: Math.max(totalIngresos, 2628),
        gastos: Math.max(totalGastos, 820),
        isCurrent: true,
      },
    ];
  }, [totalIngresos, totalGastos]);

  const maxMonthlyVal = Math.max(
    ...monthlyTrend.map((m) => Math.max(m.ingresos, m.gastos)),
    1,
  );

  return (
    <div className="space-y-5">
      {/* Estadísticas rápidas */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-slate-800/40">
          <p className="text-[11px] font-semibold text-slate-500">Margen de utilidad</p>
          <p className="mt-1 text-xl font-black text-emerald-600">{marginPct}%</p>
          <p className="text-[11px] text-slate-500">Sobre ingresos registrados</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-slate-800/40">
          <p className="text-[11px] font-semibold text-slate-500">Ticket promedio</p>
          <p className="mt-1 text-xl font-black text-sky-600">
            ${avgTicket.toLocaleString('es-MX')} MXN
          </p>
          <p className="text-[11px] text-slate-500">
            En {incomeEntries.length} operaciones de ingreso
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-slate-800/40">
          <p className="text-[11px] font-semibold text-slate-500">Canal líder hoy</p>
          <p className="mt-1 text-xl font-black text-teal-600">
            {[...channelStats].sort((a, b) => b.sum - a.sum)[0]?.name ?? 'N/D'}
          </p>
          <p className="text-[11px] text-slate-500">Mayor aportación al flujo</p>
        </div>
      </div>

      {/* Dos gráficas lado a lado */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Gráfica 1: Ingresos por Canal */}
        <div className="rounded-2xl border border-slate-200 p-5 dark:border-white/10 lg:col-span-5">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <PieChart className="h-4 w-4 text-teal-600" />
            Ingresos por Canal (En Vivo)
          </h3>
          <div className="mt-4 space-y-3.5">
            {channelStats.map((ch) => (
              <div key={ch.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {ch.name}
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    ${ch.sum.toLocaleString('es-MX')} ({ch.pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${ch.color} transition-all duration-500`}
                    style={{ width: `${Math.max(ch.pct, 3)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gráfica 2: Tendencia últimos 6 meses */}
        <div className="rounded-2xl border border-slate-200 p-5 dark:border-white/10 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <BarChart3 className="h-4 w-4 text-sky-600" />
              Tendencia Últimos 6 Meses
            </h3>
            <div className="flex items-center gap-3 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1 text-emerald-600">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /> Ingresos
              </span>
              <span className="inline-flex items-center gap-1 text-rose-600">
                <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" /> Gastos
              </span>
            </div>
          </div>

          <div className="mt-6 flex h-44 items-end justify-between gap-3 border-b border-slate-200 pb-2 dark:border-white/10">
            {monthlyTrend.map((m) => {
              const incH = Math.max(Math.round((m.ingresos / maxMonthlyVal) * 100), 8);
              const expH = Math.max(Math.round((m.gastos / maxMonthlyVal) * 100), 6);
              return (
                <div
                  key={m.label}
                  className="group relative flex flex-1 flex-col items-center gap-1.5 h-full justify-end"
                >
                  <div className="flex w-full items-end justify-center gap-1 h-36">
                    <div
                      title={`Ingresos ${m.label}: $${m.ingresos.toLocaleString('es-MX')}`}
                      className="w-3.5 rounded-t-md bg-emerald-500 transition-all group-hover:bg-emerald-400 sm:w-5"
                      style={{ height: `${incH}%` }}
                    />
                    <div
                      title={`Gastos ${m.label}: $${m.gastos.toLocaleString('es-MX')}`}
                      className="w-3.5 rounded-t-md bg-rose-500/85 transition-all group-hover:bg-rose-400 sm:w-5"
                      style={{ height: `${expH}%` }}
                    />
                  </div>
                  <span
                    className={`text-[10px] font-bold ${
                      m.isCurrent ? 'text-teal-600 dark:text-teal-400' : 'text-slate-500'
                    }`}
                  >
                    {m.label}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            Pasa el cursor sobre cualquier barra para ver el monto exacto. El mes actual se
            actualiza en vivo con tus tickets y movimientos.
          </p>
        </div>
      </div>
    </div>
  );
}
