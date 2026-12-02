export type ProductSection = 'farmacia' | 'petshop';
export type PetSpeciesTarget = 'perro' | 'gato' | 'ambos';
export type AppointmentType = 'consulta' | 'vacuna' | 'estetica' | 'urgencia';
export type AppointmentStatus = 'pendiente' | 'confirmada' | 'completada' | 'cancelada';
export type MembershipTierId = 'cachorro' | 'bienestar' | 'vip';

export interface Product {
  id: string;
  name: string;
  section: ProductSection;
  category: string;
  species: PetSpeciesTarget;
  price: number;
  offerPrice?: number;
  stock: number;
  expiresInDays?: number;
  image: string;
  description: string;
  active: boolean;
}

export interface Appointment {
  id: string;
  clientName: string;
  phone: string;
  petName: string;
  petSpecies: 'Perro' | 'Gato';
  type: AppointmentType;
  serviceName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  status: AppointmentStatus;
  bookedByAI: boolean;
  notes?: string;
}

export interface ClientPet {
  id: string;
  ownerName: string;
  phone: string;
  email: string;
  petName: string;
  species: 'Perro' | 'Gato';
  breed: string;
  age: string;
  membershipId: MembershipTierId | 'ninguna';
  membershipStatus: 'activa' | 'por_vencer' | 'inactiva';
  lastVisit: string;
  active: boolean;
}

export interface MembershipPlan {
  id: MembershipTierId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  color: string;
  benefits: string[];
}

export interface FinanceEntry {
  id: string;
  concept: string;
  channel: 'Consultas' | 'Estética' | 'Tienda / Farmacia' | 'Membresías' | 'Gasto Operativo';
  type: 'ingreso' | 'gasto';
  amount: number;
  date: string;
}
