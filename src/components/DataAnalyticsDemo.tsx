'use client';

import React, { useMemo, useState } from 'react';
import { BarChart3, Filter, AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';

interface DataAnalyticsDemoProps {
  slug: string;
}

const MANTENIMIENTO_EQUIPOS = [
  { id: 'EQ-03', nombre: 'Empacadora Automática L1', area: 'Empaque', criticidad: 'A', disp: 95.6, mttr: 7.85, fallas: 15, impacto: 615000 },
  { id: 'EQ-07', nombre: 'Montacargas Eléctrico #2', area: 'Almacén', criticidad: 'B', disp: 96.77, mttr: 7.33, fallas: 7, impacto: 185000 },
  { id: 'EQ-04', nombre: 'Banda Transportadora', area: 'Producción', criticidad: 'B', disp: 97.22, mttr: 7.13, fallas: 9, impacto: 312000 },
  { id: 'EQ-01', nombre: 'Compresor Principal Atlas', area: 'Servicios', criticidad: 'A', disp: 97.34, mttr: 7.67, fallas: 10, impacto: 589000 },
  { id: 'EQ-05', nombre: 'Caldera Vapor 150HP', area: 'Servicios', criticidad: 'A', disp: 97.41, mttr: 6.98, fallas: 11, impacto: 642000 },
  { id: 'EQ-06', nombre: 'Selladora Térmica L2', area: 'Empaque', criticidad: 'B', disp: 97.61, mttr: 8.9, fallas: 7, impacto: 245000 },
  { id: 'EQ-02', nombre: 'Cuarto Frío #1', area: 'Refrigeración', criticidad: 'A', disp: 97.79, mttr: 7.84, fallas: 10, impacto: 765000 },
  { id: 'EQ-09', nombre: 'Bomba Agua Helada', area: 'Servicios', criticidad: 'C', disp: 97.92, mttr: 8.78, fallas: 6, impacto: 142000 },
  { id: 'EQ-08', nombre: 'Chiller Proceso #2', area: 'Refrigeración', criticidad: 'A', disp: 98.13, mttr: 6.72, fallas: 10, impacto: 518000 },
  { id: 'EQ-10', nombre: 'Tablero Eléctrico General', area: 'Subestación', criticidad: 'A', disp: 99.28, mttr: 0.0, fallas: 0, impacto: 234000 },
];

const COMERCIAL_CATEGORIAS = [
  { categoria: 'Eléctrico', zona: 'Guaymas', ordenes: 33, ingresos: 196410, utilidad: 76210, margen: 38.8 },
  { categoria: 'Transmisión', zona: 'Guaymas', ordenes: 14, ingresos: 103680, utilidad: 42630, margen: 41.12 },
  { categoria: 'Frenos', zona: 'Empalme', ordenes: 25, ingresos: 56821, utilidad: 24261, margen: 42.7 },
  { categoria: 'Suspensión', zona: 'San Carlos', ordenes: 36, ingresos: 53110, utilidad: 24220, margen: 45.6 },
  { categoria: 'Motor', zona: 'Empalme', ordenes: 28, ingresos: 49843, utilidad: 22463, margen: 45.07 },
  { categoria: 'Lubricantes', zona: 'Guaymas', ordenes: 36, ingresos: 44205, utilidad: 17985, margen: 40.69 },
  { categoria: 'Filtros', zona: 'San Carlos', ordenes: 12, ingresos: 2914, utilidad: 1549, margen: 53.17 },
];

const OPERACIONES_TURNOS = [
  { linea: 'L1', turno: 'Matutino', disp: 93.17, rend: 94.27, cal: 98.07, oee: 86.13, hh: 132.2 },
  { linea: 'L2', turno: 'Matutino', disp: 92.13, rend: 94.14, cal: 98.01, oee: 85.01, hh: 90.0 },
  { linea: 'L3', turno: 'Matutino', disp: 93.26, rend: 92.96, cal: 98.17, oee: 85.1, hh: 111.4 },
  { linea: 'L1', turno: 'Vespertino', disp: 88.82, rend: 88.84, cal: 97.28, oee: 76.77, hh: 118.0 },
  { linea: 'L2', turno: 'Vespertino', disp: 90.2, rend: 89.19, cal: 96.99, oee: 78.03, hh: 87.2 },
  { linea: 'L3', turno: 'Vespertino', disp: 88.58, rend: 88.86, cal: 96.98, oee: 76.34, hh: 98.9 },
  { linea: 'L1', turno: 'Nocturno', disp: 83.21, rend: 83.16, cal: 94.11, oee: 65.12, hh: 121.2 },
  { linea: 'L2', turno: 'Nocturno', disp: 83.47, rend: 83.0, cal: 94.24, oee: 65.29, hh: 84.8 },
  { linea: 'L3', turno: 'Nocturno', disp: 82.01, rend: 81.95, cal: 94.31, oee: 63.38, hh: 102.0 },
];

export default function DataAnalyticsDemo({ slug }: DataAnalyticsDemoProps) {
  const [criticidadFilter, setCriticidadFilter] = useState<'Todas' | 'A' | 'B' | 'C'>('Todas');
  const [zonaFilter, setZonaFilter] = useState<'Todas' | 'Guaymas' | 'Empalme' | 'San Carlos'>('Todas');
  const [turnoFilter, setTurnoFilter] = useState<'Todos' | 'Matutino' | 'Vespertino' | 'Nocturno'>('Todos');

  const equiposFiltrados = useMemo(
    () =>
      criticidadFilter === 'Todas'
        ? MANTENIMIENTO_EQUIPOS
        : MANTENIMIENTO_EQUIPOS.filter((e) => e.criticidad === criticidadFilter),
    [criticidadFilter]
  );

  const categoriasFiltradas = useMemo(
    () =>
      zonaFilter === 'Todas'
        ? COMERCIAL_CATEGORIAS
        : COMERCIAL_CATEGORIAS.filter((c) => c.zona === zonaFilter),
    [zonaFilter]
  );

  const turnosFiltrados = useMemo(
    () =>
      turnoFilter === 'Todos'
        ? OPERACIONES_TURNOS
        : OPERACIONES_TURNOS.filter((t) => t.turno === turnoFilter),
    [turnoFilter]
  );

  if (slug === 'analisis-mantenimiento-industrial') {
    const dispProm = (
      equiposFiltrados.reduce((acc, e) => acc + e.disp, 0) / equiposFiltrados.length
    ).toFixed(2);
    const fallasTot = equiposFiltrados.reduce((acc, e) => acc + e.fallas, 0);
    const conFallas = equiposFiltrados.filter((e) => e.fallas > 0);
    const mttrProm = conFallas.length
      ? (conFallas.reduce((acc, e) => acc + e.mttr, 0) / conFallas.length).toFixed(2)
      : '0.00';
    const impactoTot = equiposFiltrados.reduce((acc, e) => acc + e.impacto, 0);

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-slate-900 dark:text-white">
              Simulador BI: Confiabilidad Industrial (Datos Simulados Jul–Dic 2026)
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            {(['Todas', 'A', 'B', 'C'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCriticidadFilter(c)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  criticidadFilter === c
                    ? 'bg-amber-500 text-slate-950'
                    : 'glass-panel text-slate-700 dark:text-slate-300'
                }`}
              >
                {c === 'Todas' ? 'Todas' : `Crit. ${c}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="glass-panel p-3.5">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Disponibilidad Prom.</div>
            <div className="text-xl font-bold text-emerald-500">{dispProm}%</div>
          </div>
          <div className="glass-panel p-3.5">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">MTTR Promedio</div>
            <div className="text-xl font-bold text-sky-400">{mttrProm} h</div>
          </div>
          <div className="glass-panel p-3.5">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Fallas Correctivas</div>
            <div className="text-xl font-bold text-amber-400">{fallasTot}</div>
          </div>
          <div className="glass-panel p-3.5">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Impacto Estimado</div>
            <div className="text-xl font-bold text-rose-400">${(impactoTot / 1e6).toFixed(2)}M</div>
          </div>
        </div>

        <div className="glass-panel p-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-between">
            <span>Disponibilidad por Equipo (Meta 97.5%)</span>
            <span className="text-[11px] text-slate-400">Rojo = Bajo meta</span>
          </div>
          {equiposFiltrados.slice(0, 6).map((eq) => {
            const bajoMeta = eq.disp < 97.5;
            return (
              <div key={eq.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                    {bajoMeta ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                    {eq.id} · {eq.nombre}
                  </span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {eq.disp.toFixed(2)}% (MTTR {eq.mttr}h)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${bajoMeta ? 'bg-rose-500' : 'bg-emerald-500'}`}
                    style={{ width: `${Math.min(100, Math.max(0, (eq.disp - 90) * 10))}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (slug === 'analisis-operaciones-modelo-estrella') {
    const oeeProm = (turnosFiltrados.reduce((acc, t) => acc + t.oee, 0) / turnosFiltrados.length).toFixed(2);
    const dispProm = (turnosFiltrados.reduce((acc, t) => acc + t.disp, 0) / turnosFiltrados.length).toFixed(2);
    const calProm = (turnosFiltrados.reduce((acc, t) => acc + t.cal, 0) / turnosFiltrados.length).toFixed(2);
    const hhProm = (turnosFiltrados.reduce((acc, t) => acc + t.hh, 0) / turnosFiltrados.length).toFixed(1);

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-bold text-slate-900 dark:text-white">
              Simulador Operaciones: OEE & Productividad (Datos Simulados)
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {(['Todos', 'Matutino', 'Vespertino', 'Nocturno'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTurnoFilter(t)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  turnoFilter === t
                    ? 'bg-sky-500 text-slate-950'
                    : 'glass-panel text-slate-700 dark:text-slate-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="glass-panel p-3.5">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">OEE Promedio</div>
            <div className="text-xl font-bold text-sky-400">{oeeProm}%</div>
          </div>
          <div className="glass-panel p-3.5">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Disponibilidad</div>
            <div className="text-xl font-bold text-emerald-400">{dispProm}%</div>
          </div>
          <div className="glass-panel p-3.5">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Calidad</div>
            <div className="text-xl font-bold text-indigo-400">{calProm}%</div>
          </div>
          <div className="glass-panel p-3.5">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Pzas / Hora-Hombre</div>
            <div className="text-xl font-bold text-amber-400">{hhProm}</div>
          </div>
        </div>

        <div className="glass-panel p-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            OEE por Línea y Turno (Meta 80%)
          </div>
          {turnosFiltrados.map((row) => (
            <div key={`${row.linea}-${row.turno}`} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-700 dark:text-slate-200">
                  {row.linea} · Turno {row.turno}
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">
                  OEE {row.oee}% · {row.hh} pzas/HH
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    row.oee < 70 ? 'bg-rose-500' : row.oee < 80 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${row.oee}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Comercial (Refaccionaria)
  const ingresos = categoriasFiltradas.reduce((acc, c) => acc + c.ingresos, 0);
  const utilidad = categoriasFiltradas.reduce((acc, c) => acc + c.utilidad, 0);
  const ordenes = categoriasFiltradas.reduce((acc, c) => acc + c.ordenes, 0);
  const margen = ingresos ? ((utilidad / ingresos) * 100).toFixed(2) : '0.00';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-slate-900 dark:text-white">
            Simulador Comercial: Rentabilidad por Zona (Datos Simulados)
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {(['Todas', 'Guaymas', 'Empalme', 'San Carlos'] as const).map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZonaFilter(z)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                zonaFilter === z
                  ? 'bg-emerald-500 text-slate-950'
                  : 'glass-panel text-slate-700 dark:text-slate-300'
              }`}
            >
              {z}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="glass-panel p-3.5">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Ingresos</div>
          <div className="text-xl font-bold text-emerald-400">${ingresos.toLocaleString()}</div>
        </div>
        <div className="glass-panel p-3.5">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Utilidad Bruta</div>
          <div className="text-xl font-bold text-sky-400">${utilidad.toLocaleString()}</div>
        </div>
        <div className="glass-panel p-3.5">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Margen Bruto</div>
          <div className="text-xl font-bold text-indigo-400">{margen}%</div>
        </div>
        <div className="glass-panel p-3.5">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Órdenes</div>
          <div className="text-xl font-bold text-amber-400">{ordenes}</div>
        </div>
      </div>

      <div className="glass-panel p-4 space-y-2.5">
        <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Utilidad Bruta por Categoría
        </div>
        {categoriasFiltradas.map((cat) => (
          <div key={cat.categoria} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-700 dark:text-slate-200">
                {cat.categoria} ({cat.zona})
              </span>
              <span className="font-mono font-bold text-slate-900 dark:text-white">
                ${cat.utilidad.toLocaleString()} ({cat.margen}%)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{ width: `${Math.min(100, (cat.utilidad / 80000) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
