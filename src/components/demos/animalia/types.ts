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

export interface VaccineRecord {
  id: string;
  name: string;
  appliedDate: string;
  nextDueDate: string;
  lot?: string;
}

export interface MedicalNote {
  id: string;
  date: string;
  weightKg: string;
  diagnosis: string;
  treatment: string;
}

export interface ClientPet {
  id: string;
  ownerName: string;
  phone: string;
  email: string;
  ownerPhoto?: string;
  petName: string;
  petPhoto?: string;
  species: 'Perro' | 'Gato';
  breed: string;
  age: string;
  weightKg?: string;
  allergies?: string;
  vaccines?: VaccineRecord[];
  medicalNotes?: MedicalNote[];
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

export type InvoiceDocType = 'ticket' | 'cfdi';
export type PaymentMethod = 'Efectivo' | 'Tarjeta' | 'Transferencia';

export interface InvoiceItem {
  description: string;
  qty: number;
  unitPrice: number;
  productId?: string;
}

export interface InvoiceRecord {
  id: string;
  folio: string;
  docType: InvoiceDocType;
  clientName: string;
  petName?: string;
  rfc?: string;
  cfdiUse?: string;
  paymentMethod: PaymentMethod;
  items: InvoiceItem[];
  subtotal: number;
  iva: number;
  total: number;
  date: string;
  status: 'pagado' | 'timbrada' | 'cancelada';
}
