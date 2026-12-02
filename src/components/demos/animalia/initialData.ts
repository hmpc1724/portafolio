import {
  Appointment,
  ClientPet,
  FinanceEntry,
  InvoiceRecord,
  MembershipPlan,
  Product,
} from './types';

function svgCard(bg1: string, bg2: string, emoji: string, label: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="480" height="320" rx="24" fill="url(#g)"/>
    <circle cx="240" cy="135" r="72" fill="rgba(255,255,255,0.22)"/>
    <text x="240" y="158" font-size="76" text-anchor="middle">${emoji}</text>
    <text x="240" y="255" font-family="system-ui,sans-serif" font-size="20" font-weight="700" fill="rgba(255,255,255,0.92)" text-anchor="middle">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CLINIC_OWNER_NAME = 'Tiare';
export const CLINIC_WHATSAPP = '622 173 7148';
export const CLINIC_WHATSAPP_WA = '526221737148';

export function getTodayISO(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const INITIAL_PRODUCTS: Product[] = [
  // Farmacia & Vacunas
  {
    id: 'prod-vac-quintuple',
    name: 'Vacuna Quíntuple Canina (Aplicación incluida)',
    section: 'farmacia',
    category: 'Vacunas',
    species: 'perro',
    price: 450,
    offerPrice: 380,
    stock: 18,
    expiresInDays: 24,
    image: svgCard('#0284c7', '#0f766e', '💉', 'Vacuna Quíntuple'),
    description: 'Protección contra parvovirus, moquillo, hepatitis, parainfluenza y leptospira. Incluye revisión previa.',
    active: true,
  },
  {
    id: 'prod-vac-triple-felina',
    name: 'Vacuna Triple Felina + Rabia',
    section: 'farmacia',
    category: 'Vacunas',
    species: 'gato',
    price: 520,
    stock: 12,
    expiresInDays: 65,
    image: svgCard('#0d9488', '#0369a1', '🩺', 'Triple Felina'),
    description: 'Esquema completo para gatos domésticos con certificado de vacunación impreso y digital.',
    active: true,
  },
  {
    id: 'prod-desp-bravecto',
    name: 'Tableta Antipulgas y Garrapatas (3 meses)',
    section: 'farmacia',
    category: 'Medicamentos',
    species: 'perro',
    price: 790,
    offerPrice: 690,
    stock: 4,
    expiresInDays: 19,
    image: svgCard('#2563eb', '#4f46e5', '💊', 'Antipulgas 3M'),
    description: 'Protección sistémica de larga duración para perros medianos y grandes (10 a 20 kg).',
    active: true,
  },
  {
    id: 'prod-desp-pipeta-gato',
    name: 'Pipeta Desparasitante Integral Felina',
    section: 'farmacia',
    category: 'Medicamentos',
    species: 'gato',
    price: 340,
    stock: 22,
    expiresInDays: 120,
    image: svgCard('#0891b2', '#1d4ed8', '🧴', 'Pipeta Felina'),
    description: 'Control interno y externo en una sola aplicación tópica sin estrés para tu gato.',
    active: true,
  },

  // Pet Shop: Juguetes, Ropa y Collares
  {
    id: 'prod-collar-tactico',
    name: 'Collar Reflejante + Placa Grabada QR',
    section: 'petshop',
    category: 'Collares y Correas',
    species: 'perro',
    price: 320,
    offerPrice: 259,
    stock: 15,
    image: svgCard('#ea580c', '#db2777', '🦮', 'Collar QR'),
    description: 'Nylon acolchado con costura reflejante nocturna y placa metálica con QR de contacto.',
    active: true,
  },
  {
    id: 'prod-ropa-sudadera',
    name: 'Sudadera Térmica Impermeable Animalia',
    section: 'petshop',
    category: 'Ropa',
    species: 'perro',
    price: 420,
    stock: 9,
    image: svgCard('#7c3aed', '#2563eb', '🧥', 'Sudadera Pet'),
    description: 'Tela suave transpirable ideal para paseos frescos. Disponible en tallas CH, M y G.',
    active: true,
  },
  {
    id: 'prod-juguete-rascador',
    name: 'Torre Interactiva con Catnip y Plumas',
    section: 'petshop',
    category: 'Juguetes',
    species: 'gato',
    price: 390,
    offerPrice: 310,
    stock: 7,
    image: svgCard('#d97706', '#e11d48', '🧶', 'Juguete Catnip'),
    description: 'Estimula el instinto cazador y reduce el estrés en gatos de departamento.',
    active: true,
  },
  {
    id: 'prod-juguete-mordedera',
    name: 'Hueso Dispensador de Premios Ultra Resistente',
    section: 'petshop',
    category: 'Juguetes',
    species: 'perro',
    price: 260,
    stock: 3,
    image: svgCard('#059669', '#0284c7', '🦴', 'Mordedera Pro'),
    description: 'Caucho natural grado alimenticio para mordida fuerte y limpieza dental.',
    active: true,
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'cachorro',
    name: 'Plan Cachorro',
    tagline: 'Ideal para los primeros meses',
    monthlyPrice: 349,
    color: 'from-sky-500 to-cyan-500',
    benefits: [
      '2 consultas médicas al mes sin costo',
      'Desparasitación trimestral incluida',
      '15% de descuento en esquema de vacunas',
      '10% de descuento en juguetes y collares',
    ],
  },
  {
    id: 'bienestar',
    name: 'Club Bienestar',
    tagline: 'La más popular — estilo gimnasio',
    monthlyPrice: 549,
    color: 'from-emerald-500 to-teal-500',
    benefits: [
      'Consultas generales ilimitadas',
      '1 baño y estética básica mensual incluida',
      '20% de descuento en Farmacia y Vacunas',
      '15% de descuento en Pet Shop (ropa y accesorios)',
    ],
  },
  {
    id: 'vip',
    name: 'Animalia VIP Total',
    tagline: 'Cobertura completa + prioridad 24/7',
    monthlyPrice: 899,
    color: 'from-violet-600 to-indigo-600',
    benefits: [
      'Consultas y urgencias nocturnas prioritarias',
      '2 baños medicados o estéticas completas al mes',
      'Refuerzo de vacuna anual incluido',
      '25% de descuento en toda la tienda',
    ],
  },
];

export const INITIAL_CLIENTS: ClientPet[] = [
  {
    id: 'cli-1',
    ownerName: 'Sofía Mendoza',
    phone: '622 145 8890',
    email: 'sofia.mendoza@gmail.com',
    petName: 'Max',
    species: 'Perro',
    breed: 'Golden Retriever',
    age: '2 años',
    weightKg: '29.5 kg',
    allergies: 'Ninguna conocida',
    vaccines: [
      {
        id: 'vac-1',
        name: 'Quíntuple Canina',
        appliedDate: getTodayISO(-350),
        nextDueDate: getTodayISO(15),
        lot: 'LOT-Q921',
      },
      {
        id: 'vac-2',
        name: 'Antirrábica Anual',
        appliedDate: getTodayISO(-180),
        nextDueDate: getTodayISO(185),
        lot: 'LOT-R402',
      },
    ],
    medicalNotes: [
      {
        id: 'med-1',
        date: getTodayISO(-4),
        weightKg: '29.5 kg',
        diagnosis: 'Control sano y revisión dental',
        treatment: 'Desparasitación preventiva oral',
      },
    ],
    membershipId: 'bienestar',
    membershipStatus: 'activa',
    lastVisit: getTodayISO(-4),
    active: true,
  },
  {
    id: 'cli-2',
    ownerName: 'Carlos Villalobos',
    phone: '622 109 3321',
    email: 'carlos.v@hotmail.com',
    petName: 'Luna',
    species: 'Gato',
    breed: 'Siamés',
    age: '1 año',
    weightKg: '4.1 kg',
    allergies: 'Sensibilidad a pollo en croqueta',
    vaccines: [
      {
        id: 'vac-3',
        name: 'Triple Felina',
        appliedDate: getTodayISO(-330),
        nextDueDate: getTodayISO(35),
        lot: 'LOT-F118',
      },
    ],
    medicalNotes: [
      {
        id: 'med-2',
        date: getTodayISO(-1),
        weightKg: '4.1 kg',
        diagnosis: 'Baño medicado preventivo',
        treatment: 'Shampoo hipoalergénico de avena',
      },
    ],
    membershipId: 'vip',
    membershipStatus: 'activa',
    lastVisit: getTodayISO(-1),
    active: true,
  },
  {
    id: 'cli-3',
    ownerName: 'Valeria Ramírez',
    phone: '622 178 4412',
    email: 'valeria.r@gmail.com',
    petName: 'Toby',
    species: 'Perro',
    breed: 'Pug',
    age: '6 meses',
    weightKg: '5.8 kg',
    allergies: 'Ninguna',
    vaccines: [
      {
        id: 'vac-4',
        name: 'Puppy DP (2da dosis)',
        appliedDate: getTodayISO(-25),
        nextDueDate: getTodayISO(5),
        lot: 'LOT-P204',
      },
    ],
    medicalNotes: [],
    membershipId: 'cachorro',
    membershipStatus: 'por_vencer',
    lastVisit: getTodayISO(-12),
    active: true,
  },
  {
    id: 'cli-4',
    ownerName: 'Andrés Morales',
    phone: '622 132 9077',
    email: 'andres.morales@outlook.com',
    petName: 'Michi',
    species: 'Gato',
    breed: 'Doméstico Corto',
    age: '3 años',
    weightKg: '4.8 kg',
    allergies: 'Ninguna',
    vaccines: [],
    medicalNotes: [],
    membershipId: 'ninguna',
    membershipStatus: 'inactiva',
    lastVisit: getTodayISO(-25),
    active: true,
  },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-1',
    clientName: 'Sofía Mendoza',
    phone: '622 145 8890',
    petName: 'Max',
    petSpecies: 'Perro',
    type: 'vacuna',
    serviceName: 'Refuerzo Vacuna Quíntuple',
    date: getTodayISO(0),
    time: '10:00',
    status: 'confirmada',
    bookedByAI: false,
    notes: 'Tiene Club Bienestar activo (aplicar 20% desc.).',
  },
  {
    id: 'apt-2',
    clientName: 'Carlos Villalobos',
    phone: '622 109 3321',
    petName: 'Luna',
    petSpecies: 'Gato',
    type: 'estetica',
    serviceName: 'Baño relajante + corte de uñas',
    date: getTodayISO(0),
    time: '12:00',
    status: 'confirmada',
    bookedByAI: true,
    notes: 'Agendada por Agente IA a las 23:18 hrs (fuera de horario).',
  },
  {
    id: 'apt-3',
    clientName: 'Valeria Ramírez',
    phone: '622 178 4412',
    petName: 'Toby',
    petSpecies: 'Perro',
    type: 'consulta',
    serviceName: 'Revisión general cachorro',
    date: getTodayISO(0),
    time: '16:00',
    status: 'pendiente',
    bookedByAI: true,
    notes: 'Agendada por Agente IA a las 06:40 AM.',
  },
  {
    id: 'apt-4',
    clientName: 'Andrés Morales',
    phone: '622 132 9077',
    petName: 'Michi',
    petSpecies: 'Gato',
    type: 'consulta',
    serviceName: 'Valoración dental felina',
    date: getTodayISO(1),
    time: '11:00',
    status: 'confirmada',
    bookedByAI: false,
  },
];

export const INITIAL_FINANCES: FinanceEntry[] = [
  {
    id: 'fin-1',
    concept: 'Vacuna Quíntuple + Consulta — Max',
    channel: 'Consultas',
    type: 'ingreso',
    amount: 680,
    date: getTodayISO(0),
  },
  {
    id: 'fin-2',
    concept: 'Baño y Estética VIP — Luna',
    channel: 'Estética',
    type: 'ingreso',
    amount: 450,
    date: getTodayISO(0),
  },
  {
    id: 'fin-3',
    concept: 'Collar QR + Tableta Antipulgas',
    channel: 'Tienda / Farmacia',
    type: 'ingreso',
    amount: 949,
    date: getTodayISO(0),
  },
  {
    id: 'fin-4',
    concept: 'Renovación Membresía Club Bienestar',
    channel: 'Membresías',
    type: 'ingreso',
    amount: 549,
    date: getTodayISO(-1),
  },
  {
    id: 'fin-5',
    concept: 'Reposición lote vacunas quíntuples',
    channel: 'Gasto Operativo',
    type: 'gasto',
    amount: 820,
    date: getTodayISO(-1),
  },
];

export const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: 'inv-1',
    folio: 'TKT-0041',
    docType: 'ticket',
    clientName: 'Sofía Mendoza',
    petName: 'Max',
    paymentMethod: 'Tarjeta',
    items: [
      { description: 'Vacuna Quíntuple Canina (Aplicación incluida)', qty: 1, unitPrice: 380, productId: 'prod-vac-quintuple' },
      { description: 'Consulta Médica General', qty: 1, unitPrice: 300 },
    ],
    subtotal: 586.21,
    iva: 93.79,
    total: 680,
    date: getTodayISO(0),
    status: 'pagado',
  },
  {
    id: 'inv-2',
    folio: 'FAC-0018',
    docType: 'cfdi',
    clientName: 'Carlos Villalobos',
    petName: 'Luna',
    rfc: 'VICC880412HD8',
    cfdiUse: 'G03 - Gastos en general',
    paymentMethod: 'Transferencia',
    items: [
      { description: 'Baño y Estética VIP — Luna', qty: 1, unitPrice: 450 },
      { description: 'Torre Interactiva con Catnip y Plumas', qty: 1, unitPrice: 310, productId: 'prod-juguete-rascador' },
    ],
    subtotal: 655.17,
    iva: 104.83,
    total: 760,
    date: getTodayISO(0),
    status: 'timbrada',
  },
];
