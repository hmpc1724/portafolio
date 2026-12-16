import { Project, Certificate } from '@/types';

export const CATEGORIES = [
  { id: 'all', label: 'Todos los Nichos' },
  { id: 'analisis-datos', label: '📊 Análisis de Datos & BI' },
  { id: 'saas-ia', label: '🏢 SaaS & IA' },
  { id: 'gastronomia', label: '🍲 Restaurantes & Guisos' },
  { id: 'salud', label: '🏥 Salud & Dental' },
  { id: 'construccion', label: '🏗️ Construcción & Climas' },
  { id: 'turismo', label: '🏖️ Hotelería San Carlos' },
  { id: 'servicios', label: '🧹 Limpieza & Oficios' },
  { id: 'ecommerce', label: '🛍️ E-Commerce & Retail' },
  { id: 'sustentabilidad', label: '☀️ Energía Solar & Seguridad' },
  { id: 'media', label: '🎬 Media & Streaming' },
  { id: 'portafolio', label: '💎 Marca & Creativos' },
] as const;

export const PROJECTS: Project[] = [
  // 📊 ANÁLISIS DE DATOS & BI
  {
    id: 'proj-data-comercial',
    slug: 'analisis-comercial-refaccionaria',
    title: 'Análisis Comercial — Refaccionaria Automotriz',
    category: 'analisis-datos',
    categoryLabel: 'Análisis de Datos & BI',
    nicheLabel: 'Ventas, Rentabilidad & Pareto 80/20',
    description: 'Caso de estudio (datos simulados): pipeline SQL + Python (pandas) + Excel + Streamlit sobre 210 órdenes de refacciones con limpieza, margen bruto y Pareto.',
    longDescription: 'Caso de estudio de portafolio con datos sintéticos simulados (Jul–Dic 2026) sobre una refaccionaria automotriz en Guaymas/Empalme/San Carlos. Incluye auditoría de duplicados, normalización de zonas, imputación consistente de precios nulos entre SQLite y pandas, análisis Pareto 80/20 (79.15% del ingreso en 7 clientes), reporte Excel multi-hoja con fórmulas y dashboard interactivo en Streamlit.',
    image: '/images/projects/analisis-comercial.png',
    stack: ['SQL (SQLite)', 'Python', 'pandas', 'matplotlib', 'Excel (openpyxl)', 'Streamlit'],
    features: [
      'Auditoría de calidad y deduplicación con ROW_NUMBER() y drop_duplicates()',
      'Cálculo de margen bruto (41.29%) y utilidad neta por categoría y zona',
      'Análisis Pareto 80/20 de clientes y detección de cuentas inactivas con LEFT JOIN',
      'Libro Excel automatizado con fórmulas SUMIF/COUNTIF/IFERROR y 3 gráficas PNG',
      'Dashboard interactivo en Streamlit con filtros por zona, segmento y mes'
    ],
    demoUrl: '/proyecto/analisis-comercial-refaccionaria',
    githubUrl: 'https://github.com/hmpc1724/sql-y-pandas-ordenes',
    clientGoal: 'Identificar fugas por cancelaciones (12.38%), reactivar talleres sin compras y priorizar categorías de mayor margen.',
    metrics: [
      { label: 'Ingresos', value: '$506,985' },
      { label: 'Margen Bruto', value: '41.29%' },
      { label: 'Pareto Top 7', value: '79.15%' }
    ],
    featured: true,
    accentColor: '#10b981'
  },
  {
    id: 'proj-data-mantenimiento',
    slug: 'analisis-mantenimiento-industrial',
    title: 'Analista de Mantenimiento Industrial (MTTR / MTBF)',
    category: 'analisis-datos',
    categoryLabel: 'Análisis de Datos & BI',
    nicheLabel: 'Confiabilidad, Fallas & Costos de Paro',
    description: 'Caso de estudio (datos simulados): evaluación de confiabilidad industrial sobre 10 equipos críticos y 180 OT (MTTR, MTBF, disponibilidad y costos).',
    longDescription: 'Caso de estudio de portafolio con datos sintéticos simulados para planta industrial (Jul–Dic 2026). Modela el impacto sumando gasto directo ($1.53M MXN) y lucro cesante por paros ($3.11M MXN). Detecta equipos críticos bajo meta 97.5% (EQ-03 Empacadora en 95.60%), modos de falla dominantes (Falla Eléctrica vs. Fuga/Sello) y backlog abierto.',
    image: '/images/projects/analisis-mantenimiento.png',
    stack: ['SQL (SQLite)', 'Python', 'pandas', 'matplotlib', 'Excel (openpyxl)', 'Streamlit'],
    features: [
      'Cálculo en SQL y pandas de MTTR, MTBF y Disponibilidad (%) por equipo',
      'Matriz de criticidad automática y Pareto de modos de falla correctivos',
      'Comparativa financiera Preventivo vs. Correctivo (4.6x más caro por emergencia)',
      'Control de backlog operativo (18 órdenes abiertas / 64.9 h pendientes)',
      'Dashboard Streamlit para Gerencia de Planta con filtros por área y criticidad'
    ],
    demoUrl: '/proyecto/analisis-mantenimiento-industrial',
    githubUrl: 'https://github.com/hmpc1724/analisis-mantenimiento-industrial',
    clientGoal: 'Reducir el 84.89% de gasto reactivo en emergencias y elevar la disponibilidad de equipos Criticidad A sobre 97.5%.',
    metrics: [
      { label: 'Impacto Total', value: '$4.64M' },
      { label: 'Gasto Reactivo', value: '84.89%' },
      { label: 'EQ-03 Disp.', value: '95.60%' }
    ],
    featured: true,
    accentColor: '#f59e0b'
  },
  {
    id: 'proj-data-operaciones',
    slug: 'analisis-operaciones-modelo-estrella',
    title: 'Analista de Operaciones — Modelo Estrella & OEE',
    category: 'analisis-datos',
    categoryLabel: 'Análisis de Datos & BI',
    nicheLabel: 'Producción OEE, Inventarios ABC & Costeo',
    description: 'Caso de estudio (datos simulados): Modelo Estrella (2 dimensiones, 3 tablas de hechos) integrando OEE por turno, inventarios ABC/DOH y costeo.',
    longDescription: 'Caso de estudio de portafolio con datos sintéticos simulados de Operaciones que cruza 240 corridas de producción, 48 cortes de inventario y 48 cierres de costeo (Jul–Dic 2026). Identifica la brecha de OEE entre turno Matutino (85–86%) y Nocturno (63–65%), 27 días de quiebre de stock en SKUs clave y $645,603 MXN de fuga operativa entre sobrecosto y scrap.',
    image: '/images/projects/analisis-operaciones.png',
    stack: ['Star Schema SQL', 'Python', 'pandas', 'matplotlib', 'Excel (openpyxl)', 'Streamlit'],
    features: [
      'Modelo Estrella con dim_skus, dim_lineas y 3 tablas de hechos conectadas',
      'Cálculo de OEE (Disponibilidad × Rendimiento × Calidad) y Pzas/Hora-Hombre',
      'Clasificación ABC de inventarios, rotación semestral, DOH y quiebres de stock',
      'Análisis de Costeo Real vs. Estándar y cuantificación de merma/scrap',
      'Dashboard Streamlit multi-pestaña (Producción, Inventarios y Costeo)'
    ],
    demoUrl: '/proyecto/analisis-operaciones-modelo-estrella',
    githubUrl: 'https://github.com/hmpc1724/analisis-operaciones-avanzado',
    clientGoal: 'Estabilizar el turno nocturno (L3), eliminar quiebres de stock en SKU-05/SKU-02 y frenar el sobrecosto de fin de año.',
    metrics: [
      { label: 'OEE Nocturno', value: '63.4%' },
      { label: 'Fuga Operativa', value: '$645.6K' },
      { label: 'Quiebres Crít.', value: '2 SKUs' }
    ],
    featured: true,
    accentColor: '#38bdf8'
  },
  // 🏢 NICHO 1: SAAS & IA
  {
    id: 'proj-pulse',
    slug: 'pulse-metrics',
    title: 'PulseMetrics SaaS Analytics',
    category: 'saas-ia',
    categoryLabel: 'SaaS & IA',
    nicheLabel: 'Fintech & Inteligencia de Negocios',
    suggestedPackage: 'Paquete Escalable / App IA',
    packagePrice: '$14,900 MXN',
    description: 'Suite analítica en tiempo real para negocios digitales con dashboards predictivos y monitoreo de MRR.',
    longDescription: 'PulseMetrics es una plataforma B2B concebida para fundadores y equipos de producto. Proporciona visualización en tiempo real de ingresos recurrentes (MRR/ARR), retención de usuarios por cohortes y alertas automatizadas mediante webhooks. Su interfaz combina tarjetas de vidrio esmerilado con acentos neón para facilitar la lectura de métricas críticas bajo cualquier condición lumínica.',
    image: '/images/projects/pulse-metrics.svg',
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Supabase'],
    features: [
      'Dashboards interactivos con gráficos vectoriales y zoom temporal dinámico',
      'Cálculo algorítmico de Churn Rate y Customer Lifetime Value (LTV)',
      'Exportación automatizada de reportes ejecutivos en formato PDF y CSV',
      'Sistema de notificaciones push y alertas configurables por umbral',
      'Autenticación multifactor y roles granulares de equipo'
    ],
    demoUrl: '/proyecto/pulse-metrics?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Reducir el tiempo necesario para tomar decisiones de negocio mediante analítica predictiva accesible.',
    metrics: [
      { label: 'Eventos/seg', value: '15.000+' },
      { label: 'Latencia sync', value: '< 45ms' },
      { label: 'Disponibilidad', value: '99.98%' }
    ],
    featured: false,
    accentColor: '#818cf8'
  },
  {
    id: 'proj-novapay',
    slug: 'novapay-billing',
    title: 'NovaPay Billing Engine',
    category: 'saas-ia',
    categoryLabel: 'SaaS & IA',
    nicheLabel: 'Facturación Recurrente & Cobros',
    suggestedPackage: 'Paquete Escalable / App IA',
    packagePrice: '$14,900 MXN',
    description: 'Infraestructura de facturación por uso y pasarela de cobro recurrente con conciliación bancaria instantánea.',
    longDescription: 'NovaPay simplifica la monetización de software moderno. Gestiona modelos de suscripción escalonados, cobros por consumo y facturas electrónicas automáticas con soporte multimoneda. Su panel de control permite monitorear cobros fallidos y automatizar campañas de cobro con correos inteligentes.',
    image: '/images/projects/novapay-billing.svg',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe Connect', 'Webhooks API'],
    features: [
      'Gestión de planes de suscripción: mensual, anual y cobro por llamadas de API',
      'Panel de simulación de facturación con webhook sandbox para desarrolladores',
      'Generador automático de facturas en PDF con código QR fiscal',
      'Monitoreo de eventos de pago en tiempo real con status badge translúcidos',
      'Alertas de retención preventiva antes de la fecha de expiración de tarjetas'
    ],
    demoUrl: '/proyecto/novapay-billing?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Automatizar la facturación empresarial reduciendo la fricción de pago a cero.',
    metrics: [
      { label: 'Volumen procesado', value: '$2.4M+' },
      { label: 'Recuperación pagos', value: '94%' },
      { label: 'Integración', value: '10 min' }
    ],
    featured: false,
    accentColor: '#06b6d4'
  },

  // 🍲 NICHO 2: GASTRONOMÍA & RESTAURANTES
  {
    id: 'proj-guisos',
    slug: 'la-olla-de-barro',
    title: 'La Olla de Barro — Menú del Día',
    category: 'gastronomia',
    categoryLabel: 'Restaurantes & Alimentos',
    nicheLabel: 'Restaurantes, Fondas & Dark Kitchens',
    suggestedPackage: 'Paquete Profesional',
    packagePrice: '$8,900 MXN',
    description: 'App web gastronómica de comida corrida: menú de 6 tiempos ($129), comanda de cocina y despacho a WhatsApp.',
    longDescription: 'La Olla de Barro es una aplicación web interactiva (PWA) diseñada para negocios gastronómicos tradicionales y dark kitchens. Permite al comensal personalizar su menú del día de 6 tiempos, elegir su guisado en cazuela caliente, indicar el nivel de picante, seleccionar guarniciones y despachar el pedido con ticket formal de cocina directamente al WhatsApp del negocio, evitando comisiones del 30% de plataformas de delivery.',
    image: '/images/stitch/la-olla-de-barro-hero.webp',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Lucide React', 'WhatsApp API'],
    features: [
      'Menú del día rotativo de 6 tiempos a $129 MXN con actualización en segundos',
      'Selector interactivo de cazuelas con indicador dinámico de picante',
      'Generación automática de comanda con desglose de ingredientes y notas del cliente',
      'Despacho instantáneo de la orden hacia WhatsApp sin cobro de comisiones',
      'Diseño mobile-first ultra ligero adaptado para pantallas de celular'
    ],
    demoUrl: '/demos/la-olla-de-barro.html',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Eliminar el pago de altas comisiones a apps de delivery y centralizar los pedidos por WhatsApp.',
    metrics: [
      { label: 'Ahorro Comisión', value: '30% por orden' },
      { label: 'Tiempo de Pedido', value: '< 40s' },
      { label: 'Ticket Promedio', value: '$129 MXN' }
    ],
    featured: true,
    accentColor: '#f97316'
  },

  // 🏥 NICHO 3: SALUD & DENTAL
  {
    id: 'proj-dentcare',
    slug: 'dentcare-clinica',
    title: 'DentCare — Clínica Dental Especializada',
    category: 'salud',
    categoryLabel: 'Salud & Dental',
    nicheLabel: 'Clínicas Dentales, Médicos & Consultorios',
    suggestedPackage: 'Paquete Profesional',
    packagePrice: '$8,900 MXN',
    description: 'Portal médico y dental con agenda interactiva de citas en vivo, catálogo de tratamientos y testimonios verificados.',
    longDescription: 'Diseñado específicamente para consultorios médicos y clínicas odontológicas de vanguardia. Ofrece un flujo de reserva de citas en línea disponible las 24 horas, eliminando llamadas perdidas. Incluye catálogo de especialidades (ortodoncia, implantes, estética dental), comparador fotográfico de antes/después y recordatorios automáticos hacia WhatsApp del paciente.',
    image: '/images/projects/dentcare-clinic.svg',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Calendario Interactivo'],
    features: [
      'Agendador de citas con selector de especialista, fecha y horario disponible',
      'Recordatorio automático con enlace de confirmación vía WhatsApp',
      'Galería de casos clínicos con visor de comparación antes vs. después',
      'Integración con ficha técnica y expediente digital preliminar',
      'Optimización SEO local para dominar las búsquedas en Google Maps'
    ],
    demoUrl: '/proyecto/dentcare-clinica?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Multiplicar las citas de pacientes cualificados para tratamientos de alto valor.',
    metrics: [
      { label: 'Nuevos Pacientes', value: '+45%' },
      { label: 'Ausentismo (No-show)', value: '-70%' },
      { label: 'Disponibilidad', value: '24/7' }
    ],
    featured: true,
    accentColor: '#0d9488'
  },
  {
    id: 'proj-huellacare',
    slug: 'huellacare-veterinaria-24-7',
    title: 'HuellaCare — Veterinaria + Agente IA 24/7',
    category: 'salud',
    categoryLabel: 'Salud & Veterinaria',
    nicheLabel: 'Clínicas Veterinarias & Estética Canina',
    suggestedPackage: 'Paquete Escalable / App IA',
    packagePrice: '$14,900 MXN',
    description: 'Agente IA 24/7 por WhatsApp que atiende consultas fuera de horario, cotiza vacunas/baños y agenda citas veterinarias en vivo.',
    longDescription: 'Diseñado para clínicas veterinarias que pierden clientes cuando escriben por la noche o en fin de semana. El Agente IA con Google Gemini responde al instante en WhatsApp, identifica si es consulta general, vacunación o estética canina, informa costos transparentes y aparta el horario en la agenda sin intervención humana.',
    image: '/images/projects/veterinaria-24-7.jpg',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini AI 24/7', 'WhatsApp API'],
    features: [
      'Agente IA nocturno que contesta en menos de 2 segundos cuando la clínica cerró',
      'Calificación automática: consulta médica, vacunas, estética o urgencia',
      'Agendado en vivo con folio de confirmación y recordatorio matutino por WhatsApp',
      'Historial básico de mascota (nombre, raza y motivo) enviado directo a recepción',
      'Modo Boceto Wireframe y acabado Liquid Glass listo para producción'
    ],
    demoUrl: '/proyecto/huellacare-veterinaria-24-7?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Capturar el 100% de citas nocturnas y de fin de semana sin pagar recepcionista 24 horas.',
    metrics: [
      { label: 'Citas Nocturnas', value: '+58%' },
      { label: 'Tiempo Respuesta', value: '< 2 seg' },
      { label: 'Disponibilidad', value: '24/7' }
    ],
    featured: true,
    accentColor: '#10b981'
  },
  {
    id: 'proj-apexfit',
    slug: 'apexfit-gimnasio-ia',
    title: 'ApexFit — Gimnasio + Agente IA 24/7',
    category: 'saas-ia',
    categoryLabel: 'SaaS & IA',
    nicheLabel: 'Gimnasios, CrossFit & Estudios Fitness',
    suggestedPackage: 'Paquete Escalable / App IA',
    packagePrice: '$14,900 MXN',
    description: 'Asistente IA nocturno para gimnasios que responde precios de membresías, activa clases muestra gratis y agenda recorridos 24/7.',
    longDescription: 'La mayoría de las personas buscan gimnasio entre las 9:00 PM y la medianoche. ApexFit integra un Agente IA con Google Gemini que contesta mensajes en WhatsApp mientras el club está cerrado, resuelve dudas de mensualidades, aparta cupo en clases funcionales y agenda la clase muestra gratis para el día siguiente.',
    image: '/images/projects/gimnasio-fitness.jpg',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini AI 24/7', 'Google Calendar'],
    features: [
      'Atención automática 24/7 fuera de horario de recepción',
      'Activación instantánea de Pase de Clase Muestra Gratis con folio',
      'Reserva de cupo en clases grupales y evaluación física inicial',
      'Recordatorio automático por WhatsApp antes de la primera visita',
      'Integración con paquetes mensuales y seguimiento de prospectos'
    ],
    demoUrl: '/proyecto/apexfit-gimnasio-ia?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Convertir mensajes nocturnos de redes sociales en visitas presenciales e inscripciones al día siguiente.',
    metrics: [
      { label: 'Clases Muestra', value: '+64%' },
      { label: 'Conversión Nocturna', value: '3.4x' },
      { label: 'Disponibilidad', value: '24/7' }
    ],
    featured: true,
    accentColor: '#f59e0b'
  },

  // 🏗️ NICHO 4: CONSTRUCCIÓN, CLIMAS & OFICIOS
  {
    id: 'proj-obra',
    slug: 'obramaestra-cad',
    title: 'ObraMaestra — Calculadora Civil & CAD',
    category: 'construccion',
    categoryLabel: 'Construcción & Climas',
    nicheLabel: 'Ingeniería Civil, Contratistas & Arquitectura',
    suggestedPackage: 'Paquete Escalable',
    packagePrice: '$14,900 MXN',
    description: 'Motor paramétrico de ingeniería civil según normas ACI 318 con +35 tipos de escaleras en SVG dinámico.',
    longDescription: 'ObraMaestra es una herramienta técnica concebida para ingenieros civiles, arquitectos y contratistas de edificación. Permite cuantificar con precisión milimétrica los materiales para muros, bardas perimetrales (bloques, sacos de cemento, arena descontando vanos de puertas y ventanas), cimientos corridos y losas de concreto armado. Su renderizador SVG paramétrico dibuja más de 35 tipologías de escaleras estructurales en tiempo real.',
    image: '/images/projects/obramaestra-cad.svg',
    stack: ['React 19', 'Vite', 'SVG Canvas Paramétrico', 'CSS Glassmorphism', 'Norma ACI 318'],
    features: [
      'Cálculo paramétrico de materiales para muros deduciendo vanos de carpintería',
      'Renderizador interactivo de +35 tipos de escaleras con cotas en tiempo real',
      'Cuantificación de morteros y dosificación de concreto (fc 200, 250 kg/cm²)',
      'Generador de presupuestos de obra con mano de obra y costos de insumos editables',
      'Exportación de planos acotados en PDF para presentación ante clientes'
    ],
    demoUrl: '/proyecto/obramaestra-cad?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Reducir el desperdicio de insumos en obra hasta en un 18% y acelerar presupuestos.',
    metrics: [
      { label: 'Modelos Escalera', value: '+35 SVG' },
      { label: 'Ahorro Material', value: '18%' },
      { label: 'Norma Técnica', value: 'ACI 318' }
    ],
    featured: true,
    accentColor: '#f59e0b'
  },
  {
    id: 'proj-aircon',
    slug: 'aircon-climas',
    title: 'AirCon — Refrigeración & Minisplits Sonora',
    category: 'construccion',
    categoryLabel: 'Construcción & Climas',
    nicheLabel: 'Refrigeración, Climas & Talleres Técnicos',
    suggestedPackage: 'Paquete Esencial',
    packagePrice: '$4,900 MXN',
    description: 'Landing comercial para servicio de mantenimiento y reparación urgente de aires acondicionados en Guaymas/San Carlos.',
    longDescription: 'Solución esencial de alta conversión para técnicos y talleres de refrigeración en el caluroso clima de Sonora. Diseñada para responder solicitudes de auxilio técnico en menos de 45 minutos. Incorpora cotizador de mantenimiento preventivo, recarga de gas ecológico e instalación de minisplits inverter, enlazado directamente a WhatsApp con geolocalización del cliente.',
    image: '/images/projects/aircon-climas.svg',
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'WhatsApp API'],
    features: [
      'Botón de auxilio técnico urgente con envío de ubicación por GPS',
      'Calculadora de capacidad térmica (BTUs) según los m² de la habitación',
      'Tarifario transparente de mantenimiento, limpieza y recarga de gas',
      'Garantía por escrito de 90 días en mano de obra y refacciones',
      'Integración con reseñas verificadas de Google Maps'
    ],
    demoUrl: '/proyecto/aircon-climas?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Captar llamadas de emergencia de refrigeración y cerrar servicios al instante.',
    metrics: [
      { label: 'Tiempo Respuesta', value: '< 45 min' },
      { label: 'Conversión Móvil', value: '38%' },
      { label: 'Zona Cobertura', value: '100% Local' }
    ],
    featured: false,
    accentColor: '#38bdf8'
  },
  {
    id: 'proj-zenith',
    slug: 'zenith-architects',
    title: 'Zenith Studio Arquitectura',
    category: 'construccion',
    categoryLabel: 'Construcción & Climas',
    nicheLabel: 'Despachos de Arquitectura & Proyectos',
    suggestedPackage: 'Paquete Profesional',
    packagePrice: '$8,900 MXN',
    description: 'Portal de presentación arquitectónica con visor de maquetas interactivas, memoria de calidades y dossier de proyectos.',
    longDescription: 'Diseñado para una firma de arquitectura bioclimática contemporánea. El sitio presenta proyectos mediante transiciones fluidas de planos técnicos a fotografías terminadas, despiece interactivo de materiales sostenibles y un generador personalizado de dossiers en PDF para clientes institucionales e inversores privados.',
    image: '/images/projects/zenith-architects.svg',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Canvas Shaders', 'Three.js Lite'],
    features: [
      'Visor interactivo con deslizador de capas: Plano estructural vs. Render finalizado',
      'Calculadora de eficiencia energética y ahorro de emisiones por m² construido',
      'Solicitud de visita guiada con selector interactivo de fechas disponibles',
      'Efectos de cristal ahumado mate con tipografía minimalista suiza',
      'Descarga segura de pliegos técnicos mediante enlace con caducidad'
    ],
    demoUrl: '/proyecto/zenith-architects?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Transmitir vanguardia tecnológica y rigor constructivo para licitaciones internacionales.',
    metrics: [
      { label: 'Proyectos expuestos', value: '45+' },
      { label: 'Consultas VIP', value: '+110%' },
      { label: 'Premio Web', value: 'Site of the Day' }
    ],
    featured: false,
    accentColor: '#14b8a6'
  },

  // 🏖️ NICHO 5: TURISMO & HOTELERÍA SAN CARLOS
  {
    id: 'proj-hotel',
    slug: 'luxury-hotel-guest-app',
    title: 'Luxury Hotel Guest Experience App (PWA)',
    category: 'turismo',
    categoryLabel: 'Hotelería San Carlos',
    nicheLabel: 'Hoteles Boutique, Condos & Resorts San Carlos',
    suggestedPackage: 'Paquete Escalable / App IA',
    packagePrice: '$14,900 MXN',
    description: 'Aplicación web progresiva para huéspedes con llave digital NFC, control domótico de clima y room service interactivo.',
    longDescription: 'Plataforma para huéspedes de hoteles de lujo, condominios frente al mar y rentas vacacionales en San Carlos, Sonora. Permite a los visitantes abrir la puerta de su suite mediante su teléfono con simulación NFC, regular la temperatura del aire acondicionado antes de entrar a la habitación, solicitar Room Service con seguimiento de pedido en vivo y contratar tours náuticos.',
    image: '/images/projects/luxury-hotel-app.svg',
    stack: ['React 19', 'Next.js', 'Tailwind CSS', 'Web NFC API', 'WebSockets'],
    features: [
      'Llave digital NFC virtual para apertura sin contacto de habitaciones',
      'Control de clima HVAC inteligente (rango de confort 18°C a 26°C)',
      'Catálogo interactivo de Room Service con rastreo en vivo de entrega',
      'Conserjería virtual y reserva de yates, pesca deportiva y buceo',
      'Soporte bilingüe automático (Español / Inglés)'
    ],
    demoUrl: '/proyecto/luxury-hotel-guest-app?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Elevar la valoración en TripAdvisor y Airbnb a 5 estrellas brindando una experiencia ultra premium.',
    metrics: [
      { label: 'Check-in Veloz', value: '< 30s' },
      { label: 'Ticket Room Service', value: '+35%' },
      { label: 'Idiomas', value: 'Bilingüe' }
    ],
    featured: true,
    accentColor: '#818cf8'
  },

  // 🧹 NICHO 6: SERVICIOS LOCALES & LIMPIEZA
  {
    id: 'proj-limpia',
    slug: 'limpiapro-servicios',
    title: 'LimpiaPro — Cotizador de Limpieza',
    category: 'servicios',
    categoryLabel: 'Limpieza & Oficios',
    nicheLabel: 'Empresas de Limpieza, Desinfección & Oficinas',
    suggestedPackage: 'Paquete Profesional',
    packagePrice: '$8,900 MXN',
    description: 'Cotizador dinámico reactivo en 3 pasos por m² con reserva de turnos para residencias, oficinas y naves.',
    longDescription: 'LimpiaPro automatiza el cálculo de tarifas de limpieza profesional. Los clientes introducen los metros cuadrados de su inmueble, seleccionan servicios adicionales como desinfección UV profunda o lavado de tapicería, y obtienen un presupuesto transparente en segundos, eliminando visitas previas no remuneradas y asegurando el anticipo.',
    image: '/images/projects/limpiapro-service.svg',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'WhatsApp Business API'],
    features: [
      'Calculadora reactiva en 3 pasos por tipo de inmueble (casa, oficina, comercio)',
      'Selección de extras especializados: desinfección UV, alfombras y cristales altos',
      'Asignación de cuadrillas y cálculo estimado de horas de servicio',
      'Generación de ticket formal con botón directo de confirmación por WhatsApp',
      'Panel de control de turnos y agenda semanal para el equipo de operaciones'
    ],
    demoUrl: '/proyecto/limpiapro-servicios?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Automatizar el 100% de las cotizaciones y recibir clientes decididos por WhatsApp.',
    metrics: [
      { label: 'Tiempo Cotización', value: '15 seg' },
      { label: 'Cierre WhatsApp', value: '92%' },
      { label: 'Ahorro Visitas', value: '10 hrs/sem' }
    ],
    featured: true,
    accentColor: '#0284c7'
  },

  // 🛍️ NICHO 7: E-COMMERCE & RETAIL
  {
    id: 'proj-lumina',
    slug: 'lumina-store',
    title: 'Lumina Store Boutique',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & Retail',
    nicheLabel: 'Boutiques, Moda & Accesorios de Lujo',
    suggestedPackage: 'Paquete Profesional',
    packagePrice: '$8,900 MXN',
    description: 'Boutique digital de alta gama con checkout instantáneo, visualización 360° y microinteracciones fluidas.',
    longDescription: 'Lumina Store es una plataforma de comercio electrónico de última generación concebida para marcas de diseño de vanguardia. Integra una pasarela de pago sin fricciones con Stripe, cálculo de envío geolocalizado en tiempo real, gestión optimizada de variantes de producto y transiciones visuales de cristal líquido que incrementan la tasa de conversión en un 28%.',
    image: '/images/projects/lumina-store.svg',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe API', 'Zustand'],
    features: [
      'Carrito de compras deslizable con persistencia en localStorage y sync en nube',
      'Filtrado instantáneo por atributos, tallas, paleta de colores y rango de precio',
      'Checkout optimizado en un solo paso con validaciones en tiempo real',
      'Efectos de vidrio esmerilado translúcido con reflejos especulares al hover',
      'Arquitectura responsive diseñada para una experiencia móvil ultra veloz'
    ],
    demoUrl: '/proyecto/lumina-store?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Elevar el valor percibido de marca y maximizar la conversión en dispositivos móviles.',
    metrics: [
      { label: 'Velocidad de carga', value: '0.8s' },
      { label: 'Conversión móvil', value: '+28%' },
      { label: 'Arquitectura', value: 'SSR + Static' }
    ],
    featured: true,
    accentColor: '#38bdf8'
  },
  {
    id: 'proj-artisan',
    slug: 'artisan-market',
    title: 'Mariscos & Parrilla El Rey',
    category: 'gastronomia',
    categoryLabel: 'Restaurantes & Mariscos',
    nicheLabel: 'Marisquerías, Restaurantes & Parrilla',
    suggestedPackage: 'Paquete Profesional',
    packagePrice: '$8,900 MXN',
    description: 'Menú digital interactivo en alta definición, comanda directa por WhatsApp para mesas, fotos de platillos y valoraciones locales en Google Maps.',
    longDescription: 'Mariscos & Parrilla El Rey es una plataforma web gastronómica de alta conversión diseñada para restaurantes y marisquerías de Guaymas y Sonora. Permite a los comensales visualizar el menú digital QR desde su mesa o celular, ordenar con fotos reales generadas y bocetadas en Google Stitch, seleccionar salsas artesanales con chiltepín sonorense y despachar comandas completas con número de mesa directo a WhatsApp, ahorrando comisiones de plataformas de delivery.',
    image: '/images/stitch/mariscos-el-rey-full.webp',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Google Stitch UI', 'WhatsApp API'],
    features: [
      'Menú digital interactivo con comanda por número de mesa en tiempo real',
      'Platillos emblemáticos con fotografía en alta definición: Festín Imperial y Molcajete Volcánico',
      'Barra de salsas regional con niveles de picante (Chiltepín Silvestre, Habanero Tatemado)',
      'Despacho automático de pedidos y comandas directamente hacia WhatsApp',
      'SEO Local en Google Maps para captar turismo en Guaymas y San Carlos'
    ],
    demoUrl: '/proyecto/artisan-market?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Multiplicar las comandas en mesa y pedidos para llevar sin pagar comisiones de apps externas.',
    metrics: [
      { label: 'Tiempo de pedido', value: '< 45s' },
      { label: 'Ticket promedio', value: '+35%' },
      { label: 'Calificación Google', value: '4.9/5' }
    ],
    featured: true,
    accentColor: '#f59e0b'
  },

  // ☀️ NICHO 8: ENERGÍA SOLAR & SEGURIDAD
  {
    id: 'proj-solar',
    slug: 'solartec-energia',
    title: 'Solartec — Paneles Solares & Ahorro CFE',
    category: 'sustentabilidad',
    categoryLabel: 'Energía Solar & Seguridad',
    nicheLabel: 'Instaladores Solares, Alarmas & CCTV',
    suggestedPackage: 'Paquete Profesional',
    packagePrice: '$8,900 MXN',
    description: 'Portal comercial con simulador fotovoltaico que calcula el ahorro en recibos de luz CFE para Sonora.',
    longDescription: 'En Sonora el gasto eléctrico por altas temperaturas es crítico. Solartec ofrece un simulador interactivo donde el usuario ingresa su gasto bimestral de CFE y ve de inmediato su reducción a la tarifa mínima, el número de paneles requeridos y el retorno de inversión en años. Cuenta con botón de envío de fotografía del recibo a WhatsApp para cotización formal.',
    image: '/images/projects/solartec-energia.svg',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'Simulador Fotovoltaico', 'WhatsApp API'],
    features: [
      'Simulador interactivo de ahorro bimestral CFE (hasta 95% de descuento)',
      'Calculadora de retorno de inversión (ROI) y amortización de paneles',
      'Recepción de fotografías de recibos de luz directamente por WhatsApp',
      'Catálogo de inversores inteligentes y garantías de 25 años en celdas',
      'Formulario de validación para trámite de interconexión oficial con CFE'
    ],
    demoUrl: '/proyecto/solartec-energia?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Multiplicar los prospectos residenciales e industriales interesados en energía solar.',
    metrics: [
      { label: 'Ahorro Promedio', value: 'Hasta 95%' },
      { label: 'Retorno Inversión', value: '2.4 Años' },
      { label: 'Cierres Express', value: '+52%' }
    ],
    featured: true,
    accentColor: '#eab308'
  },

  // 🎬 NICHO 9: MEDIA & STREAMING
  {
    id: 'proj-cine',
    slug: 'cinevault-v3',
    title: 'CineVault v3 — Streaming Social',
    category: 'media',
    categoryLabel: 'Media & Streaming',
    nicheLabel: 'Plataformas de Streaming & Creadores',
    suggestedPackage: 'Paquete Escalable',
    packagePrice: '$14,900 MXN',
    description: 'Catálogo cinematográfico estilo streaming con reproducción de trailers, watchlist comunitaria y reseñas.',
    longDescription: 'CineVault es una plataforma de video y entretenimiento inspirada en las grandes marcas de streaming (Netflix/HBO). Diseñada con una estética oscura y acentos Liquid Glass, permite explorar catálogos por géneros, reproducir trailers en ventanas modales en alta definición a 60 FPS, guardar títulos en watchlists personalizadas y calificar producciones con estrellas.',
    image: '/images/projects/cinevault-streaming.svg',
    stack: ['React 19', 'Firebase', 'Tailwind CSS', 'Video Player API', 'TMDB API'],
    features: [
      'Reproductor modal de trailers cinemáticos en alta resolución a 60 FPS',
      'Watchlist personalizada con persistencia en la nube y modo offline',
      'Sistema de valoración por estrellas y reseñas comunitarias en tiempo real',
      'Filtros inteligentes por categorías, año de estreno y tendencias virales',
      'Diseño Glass Dark ultra fluido adaptado para TV, desktop y móvil'
    ],
    demoUrl: '/proyecto/cinevault-v3?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Proporcionar una experiencia de consumo multimedia inmersiva y de alto rendimiento.',
    metrics: [
      { label: 'Framerate', value: '60 FPS' },
      { label: 'Latencia Buffer', value: '< 120ms' },
      { label: 'Calificación UI', value: '4.9/5' }
    ],
    featured: true,
    accentColor: '#ef4444'
  },
  {
    id: 'proj-kroma',
    slug: 'kroma-visuals',
    title: 'Kroma Motion & Visuals',
    category: 'media',
    categoryLabel: 'Media & Streaming',
    nicheLabel: 'Estudios de Animación, VFX & WebGL',
    suggestedPackage: 'Paquete Escalable',
    packagePrice: '$14,900 MXN',
    description: 'Experiencia interactiva de diseño cinético, shaders en WebGL y dirección creativa para la industria musical.',
    longDescription: 'Un laboratorio visual donde el diseño web y el arte generativo convergen. Construido con una estética radical de cristal líquido, incluye reactividad sonora al interactuar con el ratón, deformación de mallas en tiempo real y tipografías cinéticas que responden a la velocidad del scroll del usuario.',
    image: '/images/projects/kroma-visuals.svg',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WebGL Canvas', 'Web Audio API'],
    features: [
      'Generador de texturas de cristal líquido procedurales en tiempo real',
      'Sintetizador de audio sutil opcional con osciladores de baja frecuencia',
      'Catálogo navegable de identidades visuales para festivales y artistas globales',
      'Modo de inspección técnica con desglose de parámetros matemáticos',
      'Rendimiento optimizado a 60 FPS garantizado en pantallas Retina y ProMotion'
    ],
    demoUrl: '/proyecto/kroma-visuals?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Demostrar capacidades técnicas y visuales insuperables para contratos de diseño experimental.',
    metrics: [
      { label: 'Framerate', value: '60 FPS' },
      { label: 'Interacciones', value: '450K+' },
      { label: 'Impacto visual', value: 'Viral' }
    ],
    featured: false,
    accentColor: '#ec4899'
  },

  // 💎 NICHO 10: MARCA PERSONAL & CREATIVOS
  {
    id: 'proj-veloce',
    slug: 'studio-veloce',
    title: 'Studio Veloce Agencia',
    category: 'portafolio',
    categoryLabel: 'Marca & Creativos',
    nicheLabel: 'Agencias Creativas & Consultoría VIP',
    suggestedPackage: 'Paquete Profesional',
    packagePrice: '$8,900 MXN',
    description: 'Plataforma web para agencia de diseño de alta gama con agendador de consultorías y cotizador en vivo.',
    longDescription: 'Sitio corporativo concebido para una prestigiosa consultora de branding y diseño digital. Incorpora una calculadora interactiva de presupuestos donde los clientes pueden modelar el alcance de sus proyectos, un sistema de reserva directa conectado a calendarios y un showcase inmersivo con efectos hápticos visuales.',
    image: '/images/projects/studio-veloce.svg',
    stack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Cal.com Embed', 'TypeScript'],
    features: [
      'Cotizador dinámico paso a paso con desglose instantáneo de entregables y plazos',
      'Integración con agenda online para reservar llamadas de descubrimiento',
      'Secciones de casos de estudio con comparativas antes/después interactiva',
      'Fondo líquido cromático reactivo al movimiento del cursor',
      'Formularios de contacto de alta conversión con validaciones tipadas'
    ],
    demoUrl: '/proyecto/studio-veloce?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Multiplicar las solicitudes de clientes cualificados con presupuestos superiores a 5 dígitos.',
    metrics: [
      { label: 'Leads generados', value: '+64%' },
      { label: 'Tiempo en sitio', value: '3m 40s' },
      { label: 'Tasa de cierre', value: '42%' }
    ],
    featured: true,
    accentColor: '#f43f5e'
  },
  {
    id: 'proj-aura',
    slug: 'aura-creative',
    title: 'Aura Creative Studio',
    category: 'portafolio',
    categoryLabel: 'Marca & Creativos',
    nicheLabel: 'Fotografía Profesional & Dirección de Arte',
    suggestedPackage: 'Paquete Esencial',
    packagePrice: '$4,900 MXN',
    description: 'Portafolio inmersivo para dirección de arte y fotografía digital con galería fluida y modo cinemático.',
    longDescription: 'Diseñado para destacar obras visuales con la máxima elegancia. Cada galería cuenta con modos de visualización en cuadrícula o pantalla completa cinemática, soporte para metadatos EXIF, paleta de colores reactiva que se adapta automáticamente a los tonos dominantes de cada fotografía y transiciones etéreas de cristal líquido.',
    image: '/images/projects/aura-creative.svg',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'CSS Glassmorphism', 'TypeScript'],
    features: [
      'Visor fotográfico en alta resolución con zoom sin pérdida y modo oscuro puro',
      'Extracción algorítmica de color dominante para orbes líquidos contextuales',
      'Navegación por teclado (teclas de flechas y atajos directos)',
      'Diseño editorial con tipografía de alto contraste y grillas asimétricas',
      'Optimización de imágenes con carga progresiva y blur placeholder'
    ],
    demoUrl: '/proyecto/aura-creative?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Crear una presencia digital inolvidable para atraer marcas de lujo y editoriales de moda.',
    metrics: [
      { label: 'Premios ganados', value: 'Awwwards' },
      { label: 'Carga de medios', value: 'Optimizada' },
      { label: 'Engagement', value: '+85%' }
    ],
    featured: false,
    accentColor: '#c084fc'
  },

  // 🌵 DEMOS MEXICALI (PLAZA FRONTERA 2027)
  {
    id: 'proj-mxl-dental',
    slug: 'mexicali-dental-binacional',
    title: 'BajaSmile Dental & Implant — Mexicali',
    category: 'salud',
    categoryLabel: 'Turismo Médico Binacional',
    nicheLabel: 'Clínicas Dentales & Especialistas (Garita / Justo Sierra)',
    suggestedPackage: 'Línea Binacional ES/EN + Agente IA',
    packagePrice: '$22,000 MXN',
    description: 'Portal bilingüe (ES/EN) con cotizador transparente USD/MXN, credenciales verificadas y Agente IA 24/7 en WhatsApp para pacientes de California y Arizona.',
    longDescription: 'Diseñado específicamente para resolver las principales quejas del turismo médico en Mexicali: elimina la desconfianza de costos ocultos con presupuestos desglosados en USD/MXN, muestra marcas reales de implantes (Straumann/Nobel) y protocolos ADA/UABC, y conecta a un Agente IA bilingüe por WhatsApp para recibir radiografías y agendar citas en minutos.',
    image: '/images/projects/mexicali-dental-binacional.svg',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini AI WhatsApp', 'SEO California/Arizona'],
    features: [
      'Selector bilingüe instantáneo EN (USA) / ES (MX) orientado a Calexico, El Centro y Yuma',
      'Calculadora transparente de ahorro vs EE. UU. con garantía Cero Costos Ocultos',
      'Agente IA 24/7 por WhatsApp para recibir radiografías y agendar citas en sábado',
      'Sección de credenciales UABC, tomografía 3D CBCT y transporte desde Garita'
    ],
    demoUrl: '/proyecto/mexicali-dental-binacional?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Captar pacientes de California y Arizona eliminando la fricción de cotización y generando confianza inmediata.',
    metrics: [
      { label: 'Ahorro paciente', value: '50-70%' },
      { label: 'Respuesta IA', value: '< 15 seg' },
      { label: 'Ticket clínica', value: '$22,000 MXN' }
    ],
    featured: true,
    accentColor: '#14b8a6'
  },
  {
    id: 'proj-mxl-taller',
    slug: 'mexicali-taller-confianza',
    title: 'AutoDiagnóstico Cachanilla — Mexicali',
    category: 'servicios',
    categoryLabel: 'PyMEs & Servicios Locales',
    nicheLabel: 'Talleres Mecánicos, Restaurantes & Comercio Local',
    suggestedPackage: 'Paquete Profesional + SEO Maps',
    packagePrice: '$8,900 MXN',
    description: 'Sistema de seguimiento en vivo por folio, evidencia fotográfica por WhatsApp y presupuestos desglosados sin cobros sorpresa para PyMEs cachanillas.',
    longDescription: 'Ataca directamente la desconfianza reportada en reseñas de Google Maps sobre talleres y servicios locales en Mexicali. El cliente consulta el avance de su vehículo con su folio (ej. MXL-408), revisa fotos reales del diagnóstico antes de autorizar gastos y agenda citas directo por WhatsApp.',
    image: '/images/projects/mexicali-taller-confianza.svg',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WhatsApp Business', 'Google Maps SEO'],
    features: [
      'Rastreador en vivo por folio (Diagnóstico → Foto enviada → En taller → Listo)',
      'Desglose transparente de refacciones, mano de obra y garantía escrita',
      'Botón de cita rápida por WhatsApp con pre-folio automático',
      'Optimización para búsquedas locales en Blvd. Lázaro Cárdenas y zonas clave'
    ],
    demoUrl: '/proyecto/mexicali-taller-confianza?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Convertir reseñas de 4.9★ en citas reales eliminando la desconfianza del cliente local.',
    metrics: [
      { label: 'Cierre en 1ra cita', value: '+68%' },
      { label: 'Reputación Maps', value: '4.9★' },
      { label: 'Paquete', value: '$8,900 MXN' }
    ],
    featured: true,
    accentColor: '#38bdf8'
  },
  {
    id: 'proj-mxl-b2b',
    slug: 'mexicali-b2b-industrial',
    title: 'BajaPac & MRO Industrial — Mexicali',
    category: 'saas-ia',
    categoryLabel: 'Industria IMMEX & B2B',
    nicheLabel: 'Maquiladoras, Proveedores MRO & Logística Fronteriza',
    suggestedPackage: 'Portal Corporativo B2B Bilingüe',
    packagePrice: '$28,000 MXN',
    description: 'Portal B2B bilingüe (ES/EN) para proveedores de parques industriales (Palaco, PIMSA, El Vigía) con catálogo técnico, certificaciones ISO/CTPAT y cotizador RFQ.',
    longDescription: 'Resuelve la brecha binacional de las maquiladoras en Mexicali: permite que el gerente de planta en Baja California opere en español y el corporativo en EE. UU. apruebe especificaciones técnicas en inglés. Incluye certificaciones visibles (ISO 9001, CTPAT, CFDI 4.0) y generador instantáneo de RFQ por parque industrial.',
    image: '/images/projects/mexicali-b2b-industrial.svg',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'B2B RFQ Engine', 'CFDI 4.0 Ready'],
    features: [
      'Modo bilingüe ES (Planta Mexicali) / EN (US Corporate Engineering)',
      'Catálogo técnico con cumplimiento RoHS, ISO Class 7 y NIMF-15',
      'Generador instantáneo de RFQ con selector de parque industrial (Palaco, PIMSA, El Vigía)',
      'Sellos de cumplimiento ISO 9001:2015, CTPAT, OEA y facturación CFDI 4.0'
    ],
    demoUrl: '/proyecto/mexicali-b2b-industrial?demo=live',
    githubUrl: 'https://github.com/hmpc1724',
    clientGoal: 'Aprobar licitaciones con plantas IMMEX mostrando nivel técnico internacional.',
    metrics: [
      { label: 'Aprobación corp.', value: '2x rápida' },
      { label: 'Parques cubiertos', value: '4 zonas' },
      { label: 'Ticket B2B', value: '$28,000 MXN' }
    ],
    featured: true,
    accentColor: '#6366f1'
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'master-frameworks-javascript',
    title: 'Master en Frameworks JavaScript: Aprende Angular, React, Vue',
    issuer: 'Udemy',
    instructors: 'Víctor Robles',
    date: '26 de junio de 2025',
    duration: '28 horas en total',
    category: 'frontend',
    categoryLabel: 'Frontend & Frameworks',
    image: '/certificates/master-frameworks-javascript.webp',
    pdfUrl: '/certificates/master-frameworks-javascript.pdf',
    credentialId: 'UC-c0d1da80-8389-4747-8962-dd975d7d94d6',
    verificationUrl: 'https://ude.my/UC-c0d1da80-8389-4747-8962-dd975d7d94d6',
    description: 'Especialización intensiva en desarrollo frontend moderno dominando los tres frameworks líderes: React, Angular y Vue.js, con TypeScript y patrones de arquitectura escalables.',
    badgeColor: 'from-sky-500 to-indigo-600',
    topics: ['React', 'Angular', 'Vue.js', 'TypeScript', 'SPA', 'Hooks & State']
  },
  {
    id: 'desarrollo-web-moderno',
    title: 'Desarrollo Web Moderno con HTML5, CSS3 y Javascript 2025',
    issuer: 'Udemy',
    instructors: 'render2web (140,000+ estudiantes)',
    date: '26 de junio de 2025',
    duration: '53 horas en total',
    category: 'web',
    categoryLabel: 'Fundamentos & Estándares Web',
    image: '/certificates/desarrollo-web-moderno.webp',
    pdfUrl: '/certificates/desarrollo-web-moderno.pdf',
    credentialId: 'UC-9a5999d0-6416-4933-889e-901a824e2725',
    verificationUrl: 'https://ude.my/UC-9a5999d0-6416-4933-889e-901a824e2725',
    description: 'Más de 50 horas de formación integral en semántica HTML5, técnicas avanzadas de maquetación CSS3 (Flexbox, Grid, Animaciones) y JavaScript moderno ES6+ orientado a interfaces dinámicas.',
    badgeColor: 'from-amber-500 to-orange-600',
    topics: ['HTML5 Semántico', 'CSS3 Avanzado', 'JavaScript ES6+', 'Responsive Design', 'DOM & APIs']
  },
  {
    id: 'desarrollo-ia-produccion',
    title: 'Desarrollo con IA: de 0 a Producción',
    issuer: 'BIG school & {m} mouredev',
    instructors: 'Brais Moure & Romuald Fons',
    date: '16 de marzo de 2026',
    duration: '6 horas',
    category: 'ai',
    categoryLabel: 'IA en Producción',
    image: '/certificates/desarrollo-ia-produccion.webp',
    pdfUrl: '/certificates/desarrollo-ia-produccion.pdf',
    description: 'Jornadas formativas de alto nivel sobre integración de Inteligencia Artificial en flujos de producción real, despliegue de aplicaciones y optimización de productividad de software.',
    badgeColor: 'from-emerald-500 to-teal-600',
    topics: ['IA en Producción', 'Arquitectura AI', 'Pipelines & CI/CD', 'Despliegue Full Stack']
  },
  {
    id: 'iniciacion-desarrollo-ia-mouredev',
    title: 'Iniciación al Desarrollo con IA',
    issuer: 'mouredev & BIG school',
    instructors: 'Brais Moure & Romuald Fons',
    date: '05 de octubre de 2026',
    duration: '4 horas',
    category: 'ai',
    categoryLabel: 'Inteligencia Artificial',
    image: '/certificates/iniciacion-desarrollo-ia-mouredev.webp',
    pdfUrl: '/certificates/iniciacion-desarrollo-ia-mouredev.pdf',
    description: 'Curso de desarrollo con IA para el nuevo programador. Asimilación de modelos LLM, ingeniería de prompts, pair programming asistido por IA y automatización de flujos de desarrollo.',
    badgeColor: 'from-cyan-500 to-blue-600',
    topics: ['Modelos de Lenguaje', 'Prompt Engineering', 'AI DevTools', 'Flujos Automatizados']
  },
  {
    id: 'hacking-etico-aplicaciones',
    title: 'Hacking Ético: de 0 a Hackear Aplicaciones',
    issuer: 'BIG school',
    instructors: 'Mario Álvarez & Romuald Fons',
    date: '23 de octubre de 2026',
    duration: '6 horas',
    category: 'security',
    categoryLabel: 'Ciberseguridad & Hacking Ético',
    image: '/certificates/hacking-etico-aplicaciones.webp',
    pdfUrl: '/certificates/hacking-etico-aplicaciones.pdf',
    description: 'Capacitación en seguridad informática aplicada, identificación de vulnerabilidades web (OWASP Top 10), análisis de vectores de ataque y buenas prácticas de protección y blindaje.',
    badgeColor: 'from-emerald-600 to-green-700',
    topics: ['Ciberseguridad', 'OWASP Top 10', 'Auditoría Web', 'Seguridad en Aplicaciones']
  }
];

export const PROFILE_INFO = {
  name: 'Hector Miguel Palomares Cota',
  role: 'Desarrollador Web Full Stack & Analista de Datos (SQL · Python · BI)',
  tagline: 'Construyo experiencias digitales que fusionan la estética de cristal líquido con código robusto y rendimiento excepcional.',
  bio: 'Especialista en interfaces web de alto impacto, diseño UI/UX Liquid Glass y arquitectura full stack moderna con Next.js, React, TypeScript e Inteligencia Artificial (Google AI Studio / Gemini). Implemento un flujo sin riesgo para empresas: 1. Boceto visual en Google Stitch → 2. Demo interactivo en vivo → 3. Producción en Google Antigravity.',
  location: 'Mexicali, Baja California, México · Atención remota en México',
  phone: '622 225 9974',
  phoneFormatted: '+52 (622) 225-9974',
  phoneTel: 'tel:+526222259974',
  whatsappUrl: 'https://wa.me/526222259974?text=Hola%20Hector,%20vi%20tu%20portafolio%20Liquid%20Glass%20y%20me%20gustar%C3%ADa%20ver%20un%20boceto%20en%20Stitch%20para%20mi%20negocio',
  cvUrl: '/cv-hector-palomares.pdf',
  status: 'Disponible para nuevos proyectos',
  email: 'abrakza03@gmail.com',
  social: {
    github: 'https://github.com/hmpc1724',
    whatsapp: 'https://wa.me/526222259974',
    stitch: 'https://stitch.withgoogle.com',
    aistudio: 'https://aistudio.google.com'
  },
  stats: [
    { value: '24', label: 'Demos y proyectos de portafolio' },
    { value: '16', label: 'Demos interactivos por nicho' },
    { value: '5', label: 'Certificaciones profesionales' },
    { value: '97+', label: 'Horas de formación certificada' }
  ],
  skills: [
    { category: 'Frontend & Liquid Glass UI', items: ['Next.js 16', 'React 19', 'TypeScript', 'Angular', 'Vue.js', 'Tailwind CSS', 'Liquid Glass UI', 'Google Stitch'] },
    { category: 'IA & Automatización Comercial', items: ['Google AI Studio (@google/genai)', 'Google Antigravity', 'Agentes WhatsApp 24/7', 'Prompt Engineering', 'LLMs en Producción'] },
    { category: 'Backend & Ciberseguridad', items: ['Node.js', 'Next.js App Router API', 'REST & Webhooks', 'Hacking Ético', 'OWASP Top 10', 'Supabase / PostgreSQL'] },
    { category: 'Diseño, Conversión & SEO Local', items: ['Figma & Stitch Pro', 'Design Systems', 'Microanimaciones', 'Glassmorphism', 'Core Web Vitals 99+', 'Google Maps SEO'] }
  ],
  processSteps: [
    {
      step: '01',
      title: 'Boceto Visual en Google Stitch',
      description: 'Antes de escribir código o pedirte anticipo, plasmamos la interfaz visual de tu negocio en Google Stitch con estética Liquid Glass adaptada a tu giro.'
    },
    {
      step: '02',
      title: 'Demo Interactivo en Vivo',
      description: 'Pruebas en tu celular o computadora un demo funcional de tu plataforma para validar colores, secciones y experiencia de usuario.'
    },
    {
      step: '03',
      title: 'Producción en Google Antigravity',
      description: 'Una vez que confirmas tu pedido (50% anticipo), construimos tu sistema full stack en Next.js / React + TypeScript con máxima seguridad y velocidad.'
    },
    {
      step: '04',
      title: 'Lanzamiento, IA & Crecimiento',
      description: 'Ponemos en marcha tu hosting, dominio y agente IA 24/7 para comenzar a captar y atender clientes en automático.'
    }
  ]
};

export const OFFICIAL_AGENCY_PACKAGES = [
  {
    id: 'esencial',
    name: 'Plan Esencial',
    subtitle: 'Landing Page Liquid Glass de Alta Conversión',
    priceMxn: 4900,
    depositMxn: 2450,
    deliveryTime: '3 a 4 días',
    highlighted: false,
    continuityNote: 'Continuidad: Renovación $1,950/año (2.º año) o Póliza $890/mes',
    description:
      'Presencia web moderna con estética Liquid Glass, ultra-rápida en celular y enfocada en generar mensajes directos a WhatsApp.',
    features: [
      'Diseño Liquid Glass Mobile-First (4 secciones de alto impacto)',
      '1.er año de Hosting Cloud (Vercel/Cloudflare) + Dominio .com incluido',
      'Botón flotante inteligente de WhatsApp con mensaje prellenado',
      'Catálogo visual de servicios principales y galería optimizada',
      'Mapa interactivo de ubicación y horarios de atención',
      'Certificado de seguridad SSL HTTPS y carga en < 1.2 segundos'
    ]
  },
  {
    id: 'profesional',
    name: 'Plan Profesional',
    subtitle: 'Web Comercial Completa + Agenda Online + SEO Local',
    priceMxn: 8900,
    depositMxn: 4450,
    deliveryTime: '5 a 7 días',
    highlighted: true,
    continuityNote: 'Continuidad natural: Póliza Crecimiento + SEO Maps ($890/mes)',
    description:
      'Solución integral para negocios que buscan fortalecer su presencia digital, recibir citas/pedidos en línea y facilitar el contacto con clientes locales.',
    features: [
      'Todo lo incluido en el Paquete Esencial (+ primer año de Hosting y Dominio incluido en el precio)',
      'Arquitectura completa de hasta 6 secciones/vistas en React / Next.js + Tailwind',
      'Sistema interactivo de agenda de citas, cotizador o pedidos por WhatsApp',
      'Optimización de la información del Perfil de Negocio y SEO local en la zona contratada',
      'Respuestas rápidas automatizadas para preguntas frecuentes de clientes',
      'Panel de métricas de clics a WhatsApp, llamadas y visitas móviles'
    ]
  },
  {
    id: 'escalable',
    name: 'Plan Escalable',
    subtitle: 'Ecosistema Web + Agente IA 24/7 + Panel Administrable',
    priceMxn: 14900,
    depositMxn: 7450,
    deliveryTime: '7 a 10 días',
    highlighted: false,
    continuityNote: 'Operación IA: Póliza Business ($1,890/mes) • 1.er mes incluido',
    description:
      'Plataforma digital autónoma con Inteligencia Artificial integrada (Google Gemini) para calificar prospectos, cotizar y agendar 24/7.',
    features: [
      'Todo lo incluido en el Paquete Profesional (+ primer año de Hosting y Dominio incluido en el precio)',
      'Asistente de Inteligencia Artificial (Gemini) entrenado con tus precios y servicios',
      'Panel autoadministrable (Base de datos en la nube) para editar catálogo y promos',
      'Sistema multi-sucursal o control de citas/pedidos con exportación de reportes',
      'Automatización de confirmaciones y seguimiento de clientes por WhatsApp/Email',
      'Capacitación grabada para tu equipo y 60 días de soporte prioritario directo'
    ]
  }
] as const;

export const OFFICIAL_RECURRING_PLANS = [
  {
    id: 'renovacion_anual',
    name: 'Renovación Anual Básica',
    priceMxn: 1950,
    period: 'año (desde 2.º año)',
    badge: 'Desde 2.º año',
    highlighted: false,
    description:
      'El primer año de hosting y dominio está incluido en el precio del paquete. Desde el segundo año se aplica la renovación anual.',
    features: [
      'Renovación anual de tu dominio oficial (.com / .com.mx)',
      'Alojamiento Cloud; la disponibilidad depende del proveedor y del plan contratado',
      'Certificado SSL; las copias de seguridad dependen del proveedor y del plan contratado',
      'Sin rentas mensuales forzadas para sitios informativos'
    ]
  },
  {
    id: 'crecimiento_seo',
    name: 'Póliza Crecimiento + SEO Maps',
    priceMxn: 890,
    period: 'mes',
    badge: 'Recomendado',
    highlighted: true,
    description:
      'Continuidad natural del Plan Profesional: actualiza promociones y mejora la información de su Perfil de Negocio en Google Maps.',
    features: [
      'Hasta 2 ajustes menores/mes (precios, textos, fotos o promos)',
      'Optimización mensual de tu Perfil de Negocio en Google Maps',
      'Monitoreo de velocidad, seguridad y soporte técnico prioritario',
      'Reporte mensual de visitas y clics a WhatsApp (rediseños aparte)'
    ]
  },
  {
    id: 'business_ia',
    name: 'Póliza Business + Agente IA 24/7',
    priceMxn: 1890,
    period: 'mes',
    badge: 'IA Activa',
    highlighted: false,
    description:
      'Continuidad operativa del Plan Escalable + IA para sostener el consumo en la nube y evolución del asistente.',
    features: [
      'Todo lo incluido en la Póliza Crecimiento + SEO Maps',
      'Consumo y operación de Agente IA Gemini (hasta 3,000 chats/mes sujeto a límites del proveedor; excedentes se cotizan)',
      '1 actualización mensual de catálogo/FAQ + hasta 4 ajustes menores',
      'Soporte urgente por WhatsApp (nuevos flujos/APIs se cotizan aparte)'
    ]
  },
  {
    id: 'ads_iguala',
    name: 'Iguala de Tráfico (Meta / Google Ads)',
    priceMxn: 3500,
    period: 'mes',
    badge: 'Captación Local',
    highlighted: false,
    description:
      'Gestión profesional de campañas locales en Facebook, Instagram y Google para atraer clientes todos los días.',
    features: [
      'Diseño de anuncios persuasivos y segmentación en la zona contratada',
      'Configuración y optimización semanal en Meta / Google Ads',
      'Embudo conectado directo a tu Landing Page y WhatsApp',
      'Pauta directa a Meta/Google (mín. sugerido $3,000/mes; si pausas, optimizamos embudo)'
    ]
  }
] as const;
