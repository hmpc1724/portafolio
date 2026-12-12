'use client';

import React, { useMemo, useState } from 'react';
import { BarChart3, Filter, AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';

interface DataAnalyticsDemoProps {
  slug: string;
}

const MANTENIMIENTO_EQUIPOS = [
  { id: 'EQ-03', nombre: 'Empacadora Automática L1', area: 'Empaque', criticidad: 'A', disp: 95.6, fallas: 15, hrsCorr: 117.8, mtbf: 205.48, impacto: 776607.24 },
  { id: 'EQ-07', nombre: 'Montacargas Eléctrico #2', area: 'Almacén', criticidad: 'B', disp: 96.77, fallas: 7, hrsCorr: 51.3, mtbf: 335.53, impacto: 199506.65 },
  { id: 'EQ-04', nombre: 'Banda Transportadora', area: 'Producción', criticidad: 'B', disp: 97.22, fallas: 9, hrsCorr: 64.2, mtbf: 348.42, impacto: 357027.53 },
  { id: 'EQ-01', nombre: 'Compresor Principal Atlas', area: 'Servicios Generales', criticidad: 'A', disp: 97.34, fallas: 10, hrsCorr: 76.7, mtbf: 352.33, impacto: 624435.51 },
  { id: 'EQ-05', nombre: 'Caldera Vapor 150HP', area: 'Servicios Generales', criticidad: 'A', disp: 97.41, fallas: 11, hrsCorr: 76.8, mtbf: 320.29, impacto: 652800.88 },
  { id: 'EQ-06', nombre: 'Selladora Térmica L2', area: 'Empaque', criticidad: 'B', disp: 97.61, fallas: 7, hrsCorr: 62.3, mtbf: 448.24, impacto: 263780.71 },
  { id: 'EQ-02', nombre: 'Cuarto Frío #1', area: 'Refrigeración', criticidad: 'A', disp: 97.79, fallas: 10, hrsCorr: 78.4, mtbf: 424.16, impacto: 762180.73 },
  { id: 'EQ-09', nombre: 'Bomba Agua Helada', area: 'Servicios Generales', criticidad: 'C', disp: 97.92, fallas: 6, hrsCorr: 52.7, mtbf: 591.22, impacto: 204328.97 },
  { id: 'EQ-08', nombre: 'Chiller Proceso #2', area: 'Refrigeración', criticidad: 'A', disp: 98.13, fallas: 10, hrsCorr: 67.2, mtbf: 425.28, impacto: 540668.84 },
  { id: 'EQ-10', nombre: 'Tablero Eléctrico General', area: 'Subestación', criticidad: 'A', disp: 99.28, fallas: 0, hrsCorr: 0.0, mtbf: 0, impacto: 265028.54 },
];

const MODOS_FALLA_PARETO = [
  { modo: 'Falla Eléctrica', fallas: 15, hrs: 128.4, impacto: 614054.13 },
  { modo: 'Desgaste Mecánico', fallas: 15, hrs: 119.9, impacto: 630530.31 },
  { modo: 'Sensor / Instrumentación', fallas: 14, hrs: 118.6, impacto: 567396.57 },
  { modo: 'Sobrecalentamiento', fallas: 14, hrs: 105.4, impacto: 611202.38 },
  { modo: 'Fuga / Sello', fallas: 16, hrs: 99.3, impacto: 696274.55 },
  { modo: 'Lubricación Deficiente', fallas: 11, hrs: 75.8, impacto: 512499.39 },
];

const COMERCIAL_CATEGORIAS = [
  { categoria: 'Eléctrico', zona: 'Guaymas', ordenes: 33, ingresos: 196410.0, utilidad: 76210.0, margen: 38.8 },
  { categoria: 'Transmisión', zona: 'Guaymas', ordenes: 14, ingresos: 103680.0, utilidad: 42630.0, margen: 41.12 },
  { categoria: 'Frenos', zona: 'Empalme', ordenes: 25, ingresos: 56821.5, utilidad: 24261.5, margen: 42.7 },
  { categoria: 'Suspensión', zona: 'San Carlos', ordenes: 36, ingresos: 53110.5, utilidad: 24220.5, margen: 45.6 },
  { categoria: 'Motor', zona: 'Empalme', ordenes: 28, ingresos: 49843.0, utilidad: 22463.0, margen: 45.07 },
  { categoria: 'Lubricantes', zona: 'Guaymas', ordenes: 36, ingresos: 44205.75, utilidad: 17985.75, margen: 40.69 },
  { categoria: 'Filtros', zona: 'San Carlos', ordenes: 12, ingresos: 2914.5, utilidad: 1549.5, margen: 53.17 },
];

const COMERCIAL_MENSUAL = [
  { mes: '2026-07', ordenes: 42, ingresos: 123217.25, utilidad: 51392.25 },
  { mes: '2026-08', ordenes: 35, ingresos: 69996.5, utilidad: 28846.5 },
  { mes: '2026-09', ordenes: 35, ingresos: 104337.5, utilidad: 42982.5 },
  { mes: '2026-10', ordenes: 33, ingresos: 86066.0, utilidad: 35401.0 },
  { mes: '2026-11', ordenes: 21, ingresos: 60496.75, utilidad: 25461.75 },
  { mes: '2026-12', ordenes: 18, ingresos: 62871.25, utilidad: 25236.25 },
];

const COMERCIAL_PARETO_CLIENTES = [
  { cliente: 'Autotransportes Sonora Sur', ordenes: 19, ingresos: 84853.5, acum: 16.74 },
  { cliente: 'Taller Mecánico El Puerto', ordenes: 20, ingresos: 60245.0, acum: 28.62 },
  { cliente: 'Refacciones y Frenos Express', ordenes: 15, ingresos: 60180.0, acum: 40.49 },
  { cliente: 'Flotilla Agrícola del Valle', ordenes: 23, ingresos: 57205.75, acum: 51.77 },
  { cliente: 'Flotilla Pesquera del Mar', ordenes: 19, ingresos: 55267.0, acum: 62.67 },
  { cliente: 'Aseguradora Pacífico Norte', ordenes: 12, ingresos: 51784.5, acum: 72.89 },
  { cliente: 'Taller Nuevo Horizonte (Sin compras)', ordenes: 0, ingresos: 0.0, acum: 100.0 },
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

const OPERACIONES_INVENTARIO = [
  { sku: 'SKU-03 · Caja Corrugada Export.', abc: 'A', rotacion: 8.41, doh: 20.7, quiebres: 1, estado: 'Saludable' },
  { sku: 'SKU-05 · Bolsa Laminada 5kg', abc: 'A', rotacion: 20.04, doh: 11.6, quiebres: 27, estado: 'Quiebre Crítico' },
  { sku: 'SKU-07 · Película Stretch 18"', abc: 'A', rotacion: 3.38, doh: 50.9, quiebres: 0, estado: 'Sobreinventario' },
  { sku: 'SKU-02 · Tapa Rosca 38mm', abc: 'B', rotacion: 17.23, doh: 5.5, quiebres: 27, estado: 'Quiebre Crítico' },
];

const OPERACIONES_COSTEO = [
  { sku: 'SKU-07 · Película Stretch', std: 95.0, real: 97.47, desvPct: 2.6, fugaTotal: 334977.29 },
  { sku: 'SKU-03 · Caja Corrugada', std: 14.5, real: 15.35, desvPct: 5.87, fugaTotal: 114753.43 },
  { sku: 'SKU-05 · Bolsa Laminada', std: 6.4, real: 6.86, desvPct: 7.26, fugaTotal: 86441.82 },
  { sku: 'SKU-01 · Envase PET 1L', std: 4.2, real: 4.38, desvPct: 4.35, fugaTotal: 51782.07 },
];

export default function DataAnalyticsDemo({ slug }: DataAnalyticsDemoProps) {
  const [criticidadFilter, setCriticidadFilter] = useState<'Todas' | 'A' | 'B' | 'C'>('Todas');
  const [areaFilter, setAreaFilter] = useState<string>('Todas');
  const [zonaFilter, setZonaFilter] = useState<'Todas' | 'Guaymas' | 'Empalme' | 'San Carlos'>('Todas');
  const [comercialTab, setComercialTab] = useState<'categorias' | 'mensual' | 'pareto'>('categorias');
  const [turnoFilter, setTurnoFilter] = useState<'Todos' | 'Matutino' | 'Vespertino' | 'Nocturno'>('Todos');
  const [opsTab, setOpsTab] = useState<'oee' | 'inventario' | 'costeo'>('oee');

  const areasDisponibles = useMemo(
    () => ['Todas', ...Array.from(new Set(MANTENIMIENTO_EQUIPOS.map((e) => e.area)))],
    []
  );

  const equiposFiltrados = useMemo(
    () =>
      MANTENIMIENTO_EQUIPOS.filter(
        (e) =>
          (criticidadFilter === 'Todas' || e.criticidad === criticidadFilter) &&
          (areaFilter === 'Todas' || e.area === areaFilter)
      ),
    [criticidadFilter, areaFilter]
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
    const dispProm = equiposFiltrados.length
      ? (equiposFiltrados.reduce((acc, e) => acc + e.disp, 0) / equiposFiltrados.length).toFixed(2)
      : '0.00';
    const fallasTot = equiposFiltrados.reduce((acc, e) => acc + e.fallas, 0);
    const hrsCorrTot = equiposFiltrados.reduce((acc, e) => acc + e.hrsCorr, 0);
    // MTTR global ponderado correcto: horas totales de reparación / fallas totales
    const mttrGlobal = fallasTot > 0 ? (hrsCorrTot / fallasTot).toFixed(2) : '0.00';
    const conFallas = equiposFiltrados.filter((e) => e.fallas > 0);
    const mtbfProm = conFallas.length
      ? (conFallas.reduce((acc, e) => acc + e.mtbf, 0) / conFallas.length).toFixed(1)
      : '—';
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
          <div className="flex flex-wrap items-center gap-2">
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
            <select
              aria-label="Filtrar por área"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold glass-panel text-slate-700 dark:text-slate-200 bg-transparent"
            >
              {areasDisponibles.map((a) => (
                <option key={a} value={a} className="bg-slate-900 text-white">
                  Área: {a}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="glass-panel p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Disponibilidad</div>
            <div className="text-lg font-bold text-emerald-500">{dispProm}%</div>
          </div>
          <div className="glass-panel p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">MTTR Global</div>
            <div className="text-lg font-bold text-sky-400">{mttrGlobal} h</div>
          </div>
          <div className="glass-panel p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">MTBF Prom.</div>
            <div className="text-lg font-bold text-indigo-400">{mtbfProm} h</div>
          </div>
          <div className="glass-panel p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Fallas Corr.</div>
            <div className="text-lg font-bold text-amber-400">{fallasTot}</div>
          </div>
          <div className="glass-panel p-3 col-span-2 sm:col-span-1">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Impacto Total</div>
            <div className="text-lg font-bold text-rose-400">${(impactoTot / 1e6).toFixed(3)}M</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="glass-panel p-4 space-y-2.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-between">
              <span>Disponibilidad & MTBF por Equipo (Meta 97.5%)</span>
            </div>
            {equiposFiltrados.slice(0, 6).map((eq) => {
              const bajoMeta = eq.disp < 97.5;
              const mttrEq = eq.fallas > 0 ? (eq.hrsCorr / eq.fallas).toFixed(2) : '0.00';
              return (
                <div key={eq.id} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-700 dark:text-slate-200 flex items-center gap-1">
                      {bajoMeta ? (
                        <AlertTriangle className="w-3 h-3 text-rose-400 shrink-0" />
                      ) : (
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      )}
                      {eq.id} · {eq.nombre}
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {eq.disp.toFixed(2)}% · MTTR {mttrEq}h · MTBF {eq.mtbf || '—'}h
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${bajoMeta ? 'bg-rose-500' : 'bg-emerald-500'}`}
                      style={{ width: `${Math.min(100, Math.max(0, (eq.disp - 90) * 10))}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="glass-panel p-4 space-y-2.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Pareto de Modos de Falla (Horas Perdidas e Impacto)
            </div>
            {MODOS_FALLA_PARETO.map((m) => (
              <div key={m.modo} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-700 dark:text-slate-200">{m.modo} ({m.fallas})</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {m.hrs}h · ${(m.impacto / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-amber-500"
                    style={{ width: `${(m.hrs / 135) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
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
              Simulador Operaciones: Modelo Estrella (Datos Simulados)
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'oee', label: 'Producción OEE' },
              { id: 'inventario', label: 'Inventarios ABC/DOH' },
              { id: 'costeo', label: 'Costeo & Scrap' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setOpsTab(tab.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  opsTab === tab.id
                    ? 'bg-sky-500 text-slate-950'
                    : 'glass-panel text-slate-700 dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {opsTab === 'oee' && (
          <>
            <div className="flex flex-wrap gap-1.5">
              {(['Todos', 'Matutino', 'Vespertino', 'Nocturno'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTurnoFilter(t)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                    turnoFilter === t
                      ? 'bg-indigo-500 text-white'
                      : 'glass-panel text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Turno: {t}
                </button>
              ))}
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
            <div className="glass-panel p-4 space-y-2">
              {turnosFiltrados.map((row) => (
                <div key={`${row.linea}-${row.turno}`} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-700 dark:text-slate-200">{row.linea} · Turno {row.turno}</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">OEE {row.oee}% · {row.hh} pzas/HH</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.oee < 70 ? 'bg-rose-500' : row.oee < 80 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                      style={{ width: `${row.oee}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {opsTab === 'inventario' && (
          <div className="glass-panel p-4 space-y-3">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Clasificación ABC, Rotación Semestral y Días de Inventario (Cierre $436,967 MXN)
            </div>
            <div className="space-y-2">
              {OPERACIONES_INVENTARIO.map((item) => (
                <div key={item.sku} className="flex flex-wrap items-center justify-between gap-2 text-xs p-2.5 rounded-xl bg-slate-900/40 border border-white/5">
                  <span className="font-semibold text-white">{item.sku} (Clase {item.abc})</span>
                  <span className="font-mono text-slate-300">
                    Rotación {item.rotacion}x · DOH {item.doh}d · Quiebres: {item.quiebres}d
                  </span>
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                    item.estado === 'Quiebre Crítico' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {item.estado}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {opsTab === 'costeo' && (
          <div className="glass-panel p-4 space-y-3">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Costeo Real vs. Estándar y Fuga por Scrap ($645,603.25 MXN totales)
            </div>
            <div className="space-y-2">
              {OPERACIONES_COSTEO.map((c) => (
                <div key={c.sku} className="flex flex-wrap items-center justify-between gap-2 text-xs p-2.5 rounded-xl bg-slate-900/40 border border-white/5">
                  <span className="font-semibold text-white">{c.sku}</span>
                  <span className="font-mono text-slate-300">Std ${c.std.toFixed(2)} → Real ${c.real.toFixed(2)} (+{c.desvPct}%)</span>
                  <span className="font-mono font-bold text-rose-400">Fuga ${c.fugaTotal.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}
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
            Simulador Comercial: Refaccionaria (Datos Simulados Jul–Dic 2026)
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {([
            { id: 'categorias', label: 'Categorías' },
            { id: 'mensual', label: 'Evolución Mensual' },
            { id: 'pareto', label: 'Pareto Clientes' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setComercialTab(tab.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                comercialTab === tab.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'glass-panel text-slate-700 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {comercialTab === 'categorias' && (
        <>
          <div className="flex flex-wrap gap-1.5">
            {(['Todas', 'Guaymas', 'Empalme', 'San Carlos'] as const).map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZonaFilter(z)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  zonaFilter === z
                    ? 'bg-sky-500 text-slate-950'
                    : 'glass-panel text-slate-700 dark:text-slate-300'
                }`}
              >
                Zona: {z}
              </button>
            ))}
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
          <div className="glass-panel p-4 space-y-2">
            {categoriasFiltradas.map((cat) => (
              <div key={cat.categoria} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-700 dark:text-slate-200">{cat.categoria} ({cat.zona})</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">${cat.utilidad.toLocaleString()} ({cat.margen}%)</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.min(100, (cat.utilidad / 80000) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {comercialTab === 'mensual' && (
        <div className="glass-panel p-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Evolución Temporal Jul–Dic 2026 (Total: $506,985.25 MXN)
          </div>
          {COMERCIAL_MENSUAL.map((m) => (
            <div key={m.mes} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-700 dark:text-slate-200">{m.mes} ({m.ordenes} órdenes)</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">${m.ingresos.toLocaleString()} · Utilidad ${m.utilidad.toLocaleString()}</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-sky-500" style={{ width: `${(m.ingresos / 130000) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {comercialTab === 'pareto' && (
        <div className="glass-panel p-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Pareto de Clientes (79.15% concentrado en Top 7 + Cuenta inactiva)
          </div>
          {COMERCIAL_PARETO_CLIENTES.map((c) => (
            <div key={c.cliente} className="flex justify-between text-xs p-2 rounded-lg bg-slate-900/40">
              <span className="text-slate-200">{c.cliente}</span>
              <span className="font-mono font-bold text-emerald-400">
                ${c.ingresos.toLocaleString()} ({c.ordenes} órd. · Acum {c.acum}%)
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
