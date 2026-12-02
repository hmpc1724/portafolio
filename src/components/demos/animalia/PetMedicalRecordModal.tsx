'use client';

import React, { useState } from 'react';
import {
  FileHeart,
  MessageCircle,
  Plus,
  Printer,
  Syringe,
  X,
} from 'lucide-react';
import { ClientPet, MedicalNote, VaccineRecord } from './types';
import { getTodayISO } from './initialData';

interface PetMedicalRecordModalProps {
  client: ClientPet;
  onClose: () => void;
  onUpdateClient: (updated: ClientPet) => void;
}

function buildWhatsAppUrl(phone: string, text: string): string {
  const digits = phone.replace(/\D/g, '');
  const full = digits.length === 10 ? `52${digits}` : digits;
  return `https://wa.me/${full}?text=${encodeURIComponent(text)}`;
}

export default function PetMedicalRecordModal({
  client,
  onClose,
  onUpdateClient,
}: PetMedicalRecordModalProps) {
  const [vacName, setVacName] = useState('Vacuna Quíntuple Canina');
  const [vacDaysNext, setVacDaysNext] = useState('365');
  const [vacLot, setVacLot] = useState('LOT-2026');

  const [noteWeight, setNoteWeight] = useState(client.weightKg ?? '');
  const [noteDiagnosis, setNoteDiagnosis] = useState('');
  const [noteTreatment, setNoteTreatment] = useState('');

  const vaccines = client.vaccines ?? [];
  const medicalNotes = client.medicalNotes ?? [];

  const handleAddVaccine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vacName.trim()) return;
    const newVac: VaccineRecord = {
      id: `vac-${Date.now()}`,
      name: vacName.trim(),
      appliedDate: getTodayISO(0),
      nextDueDate: getTodayISO(Number(vacDaysNext) || 365),
      lot: vacLot.trim() || undefined,
    };
    onUpdateClient({
      ...client,
      vaccines: [newVac, ...vaccines],
      lastVisit: getTodayISO(0),
    });
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteDiagnosis.trim()) return;
    const newNote: MedicalNote = {
      id: `med-${Date.now()}`,
      date: getTodayISO(0),
      weightKg: noteWeight.trim() || client.weightKg || 'N/D',
      diagnosis: noteDiagnosis.trim(),
      treatment: noteTreatment.trim() || 'Seguimiento en casa',
    };
    onUpdateClient({
      ...client,
      weightKg: noteWeight.trim() || client.weightKg,
      medicalNotes: [newNote, ...medicalNotes],
      lastVisit: getTodayISO(0),
    });
    setNoteDiagnosis('');
    setNoteTreatment('');
  };

  const nextVaccine = vaccines[0];
  const whatsappMessage = nextVaccine
    ? `Hola ${client.ownerName}, te saludamos de Veterinaria Animalia 🐾. Te recordamos que a ${client.petName} le toca su refuerzo de ${nextVaccine.name} el ${nextVaccine.nextDueDate}. ¿Te apartamos horario?`
    : `Hola ${client.ownerName}, te saludamos de Veterinaria Animalia 🐾 para saber cómo sigue ${client.petName}.`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-slate-100">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-white/10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-600">
              <FileHeart className="h-3.5 w-3.5" /> Carnet Digital & Expediente Clínico
            </span>
            <h3 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
              {client.species === 'Perro' ? '🐶' : '🐱'} {client.petName} — {client.breed} ({client.age})
            </h3>
            <p className="text-xs text-slate-500">
              Dueño: <strong>{client.ownerName}</strong> • Tel: {client.phone} • Peso:{' '}
              <strong>{client.weightKg || 'Por registrar'}</strong> • Alergias:{' '}
              <strong>{client.allergies || 'Ninguna'}</strong>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={buildWhatsAppUrl(client.phone, whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <MessageCircle className="h-3.5 w-3.5" /> Recordatorio WhatsApp
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:text-slate-200"
            >
              <Printer className="h-3.5 w-3.5" /> Imprimir Carnet
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          {/* CARNET DE VACUNAS */}
          <div className="space-y-4">
            <h4 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <Syringe className="h-4 w-4 text-teal-600" /> Carnet de Vacunación
            </h4>

            <div className="space-y-2">
              {vaccines.length === 0 ? (
                <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-800">
                  Aún no hay vacunas registradas en el carnet.
                </p>
              ) : (
                vaccines.map((v) => (
                  <div
                    key={v.id}
                    className="rounded-xl border border-slate-200 p-3 text-xs dark:border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 dark:text-white">
                        {v.name}
                      </span>
                      {v.lot && (
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {v.lot}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                      <span>Aplicada: {v.appliedDate}</span>
                      <span className="font-bold text-teal-600 dark:text-teal-400">
                        Próximo refuerzo: {v.nextDueDate}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleAddVaccine}
              className="space-y-2.5 rounded-2xl bg-slate-50 p-3.5 text-xs dark:bg-slate-800/60"
            >
              <p className="font-bold text-slate-700 dark:text-slate-200">
                Registrar nueva vacuna aplicada hoy:
              </p>
              <input
                required
                value={vacName}
                onChange={(e) => setVacName(e.target.value)}
                placeholder="Nombre de la vacuna"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={vacDaysNext}
                  onChange={(e) => setVacDaysNext(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                >
                  <option value="21">Refuerzo en 21 días</option>
                  <option value="30">Refuerzo en 30 días</option>
                  <option value="180">Refuerzo en 6 meses</option>
                  <option value="365">Refuerzo anual (365d)</option>
                </select>
                <input
                  value={vacLot}
                  onChange={(e) => setVacLot(e.target.value)}
                  placeholder="Lote (opcional)"
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 dark:border-white/15 dark:bg-slate-900"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-teal-600 py-2 font-bold text-white hover:bg-teal-500"
              >
                <Plus className="h-3.5 w-3.5" /> Agregar al Carnet
              </button>
            </form>
          </div>

          {/* HISTORIAL CLÍNICO */}
          <div className="space-y-4">
            <h4 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <FileHeart className="h-4 w-4 text-sky-600" /> Historial de Consultas
            </h4>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {medicalNotes.length === 0 ? (
                <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-800">
                  Sin notas clínicas registradas aún.
                </p>
              ) : (
                medicalNotes.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-xl border border-slate-200 p-3 text-xs dark:border-white/10"
                  >
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>{n.date}</span>
                      <span className="font-bold">Peso: {n.weightKg}</span>
                    </div>
                    <p className="mt-1 font-bold text-slate-900 dark:text-white">{n.diagnosis}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                      Tratamiento: {n.treatment}
                    </p>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleAddNote}
              className="space-y-2.5 rounded-2xl bg-slate-50 p-3.5 text-xs dark:bg-slate-800/60"
            >
              <p className="font-bold text-slate-700 dark:text-slate-200">
                Agregar nota de consulta:
              </p>
              <div className="grid grid-cols-3 gap-2">
                <input
                  value={noteWeight}
                  onChange={(e) => setNoteWeight(e.target.value)}
                  placeholder="Peso (ej. 12 kg)"
                  className="col-span-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                />
                <input
                  required
                  value={noteDiagnosis}
                  onChange={(e) => setNoteDiagnosis(e.target.value)}
                  placeholder="Diagnóstico / Motivo"
                  className="col-span-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <input
                value={noteTreatment}
                onChange={(e) => setNoteTreatment(e.target.value)}
                placeholder="Tratamiento o receta"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-slate-900 py-2 font-bold text-white hover:bg-sky-600 dark:bg-sky-500 dark:text-slate-950"
              >
                <Plus className="h-3.5 w-3.5" /> Guardar Nota Clínica
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
