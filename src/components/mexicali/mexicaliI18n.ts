export type LangCode = 'es' | 'en' | 'zh' | 'fr' | 'de' | 'ja';

export const LANGUAGES: { code: LangCode; label: string; flag: string }[] = [
  { code: 'es', label: 'Español', flag: '🇲🇽' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
];

export const DENTAL_I18N: Record<
  LangCode,
  {
    borderBadge: string;
    reviewsBadge: string;
    zeroHiddenTitle: string;
    zeroHiddenSub: string;
    sterilTitle: string;
    sterilSub: string;
    aiTitle: string;
    aiSub: string;
    selectTitle: string;
    estimateTitle: string;
    saveLabel: string;
    usAvg: string;
    ourPrice: string;
    slotLabel: string;
    bookBtn: string;
    bookedTitle: string;
    bookedSub: string;
    shuttle: string;
    treatments: Record<string, string>;
    slots: string[];
  }
> = {
  es: {
    borderBadge: 'A 5 min de Garita Calexico • Justo Sierra',
    reviewsBadge: '4.9★ (340+ Reseñas CA/AZ)',
    zeroHiddenTitle: 'Garantía Cero Costos Ocultos',
    zeroHiddenSub: 'Presupuesto desglosado por escrito',
    sterilTitle: 'Especialistas UABC + Protocolo ADA',
    sterilSub: 'Incluye tomografía 3D y entrega digital',
    aiTitle: 'Agente IA Multilingüe 24/7',
    aiSub: 'Cotiza por WhatsApp con radiografías',
    selectTitle: '1. Selecciona Tratamiento (Precios Reales)',
    estimateTitle: 'Cotización Desglosada',
    saveLabel: 'Ahorro vs EE.UU.',
    usAvg: 'Promedio EE. UU.:',
    ourPrice: 'Precio BajaSmile:',
    slotLabel: 'Horario Preferido:',
    bookBtn: 'Apartar Cotización por WhatsApp IA',
    bookedTitle: '¡Cita y Plan Enviados por WhatsApp IA!',
    bookedSub: 'Plan escrito reservado sin cargos sorpresa.',
    shuttle: 'Transporte gratis en Garita',
    treatments: {
      implant: 'Implante Dental de Titanio + Corona',
      crown: 'Corona de Zirconia Monolítica',
      rootcanal: 'Endodoncia con Microscopio + Resina',
      cleaning: 'Limpieza Ultrasónica + Rayos X 3D',
    },
    slots: [
      'Mañana 9:30 AM (Transporte Garita)',
      'Sábado 10:00 AM (Turno Fin de Semana)',
      'Lunes 11:15 AM (Evaluación + 3D)',
    ],
  },
  en: {
    borderBadge: '5 min from Calexico Border • Justo Sierra',
    reviewsBadge: '4.9★ (340+ CA/AZ Reviews)',
    zeroHiddenTitle: 'Zero Hidden Fees Guarantee',
    zeroHiddenSub: 'Written itemized plan before sitting',
    sterilTitle: 'UABC & ADA-Grade Sterilization',
    sterilSub: '3D CBCT Scanner & Digital X-Rays included',
    aiTitle: '24/7 Multilingual AI Concierge',
    aiSub: 'Send X-rays via WhatsApp for instant quote',
    selectTitle: '1. Select Treatment (Transparent Pricing)',
    estimateTitle: 'Itemized Estimate',
    saveLabel: 'Save vs US',
    usAvg: 'CA/AZ Avg. Cost:',
    ourPrice: 'BajaSmile Price:',
    slotLabel: 'Preferred Appointment Slot:',
    bookBtn: 'Lock Quote on WhatsApp AI',
    bookedTitle: 'WhatsApp AI Dispatch Ready!',
    bookedSub: 'Written itemized plan reserved with zero hidden fees.',
    shuttle: 'Free Calexico Shuttle',
    treatments: {
      implant: 'Titanium Dental Implant + Crown',
      crown: 'Monolithic Zirconia Crown',
      rootcanal: 'Microscopic Root Canal + Filling',
      cleaning: 'Ultrasonic Cleaning + 3D X-Ray',
    },
    slots: [
      'Tomorrow 9:30 AM (Border Pickup)',
      'Saturday 10:00 AM (Weekend Slot)',
      'Monday 11:15 AM (Consult + 3D Scan)',
    ],
  },
  zh: {
    borderBadge: '距卡莱克西科口岸 5 分钟 • Justo Sierra',
    reviewsBadge: '4.9★ (340+ 加州/亚利桑那好评)',
    zeroHiddenTitle: '零隐形消费承诺',
    zeroHiddenSub: '就诊前提供书面明细报价',
    sterilTitle: 'UABC 专家 + ADA 消毒标准',
    sterilSub: '含 3D 口腔 CT 与数字影像拷贝',
    aiTitle: '24/7 多语种 AI 客服',
    aiSub: '通过 WhatsApp 发送 X 光片快速报价',
    selectTitle: '1. 选择治疗项目（透明价格）',
    estimateTitle: '明细报价单',
    saveLabel: '比美国节省',
    usAvg: '美国平均价格:',
    ourPrice: 'BajaSmile 价格:',
    slotLabel: '预约时间:',
    bookBtn: '通过 WhatsApp AI 锁定报价',
    bookedTitle: 'WhatsApp AI 预约已确认！',
    bookedSub: '已为您保留书面报价与无隐形消费保障。',
    shuttle: '口岸免费接送',
    treatments: {
      implant: '钛合金种植牙 + 牙冠',
      crown: '全瓷氧化锆牙冠',
      rootcanal: '显微镜根管治疗 + 补牙',
      cleaning: '超声波洁牙 + 3D X 光',
    },
    slots: [
      '明天 9:30 AM（口岸免费接送）',
      '周六 10:00 AM（周末门诊）',
      '周一 11:15 AM（检查 + 3D 扫描）',
    ],
  },
  fr: {
    borderBadge: 'À 5 min de Calexico • Justo Sierra',
    reviewsBadge: '4.9★ (340+ Avis CA/AZ)',
    zeroHiddenTitle: 'Garantie Zéro Frais Cachés',
    zeroHiddenSub: 'Devis détaillé par écrit avant le soin',
    sterilTitle: 'Spécialistes UABC & Norme ADA',
    sterilSub: 'Scanner 3D CBCT et radios inclus',
    aiTitle: 'Concierge IA Multilingue 24/7',
    aiSub: 'Envoyez vos radios sur WhatsApp',
    selectTitle: '1. Choisir un Soin (Tarifs Transparents)',
    estimateTitle: 'Devis Détaillé',
    saveLabel: 'Économie vs USA',
    usAvg: 'Moyenne USA :',
    ourPrice: 'Tarif BajaSmile :',
    slotLabel: 'Créneau Souhaité :',
    bookBtn: 'Bloquer le Devis sur WhatsApp IA',
    bookedTitle: 'Rendez-vous & Devis prêts sur WhatsApp !',
    bookedSub: 'Plan écrit réservé sans frais cachés.',
    shuttle: 'Navette gratuite frontière',
    treatments: {
      implant: 'Implant Titane + Couronne',
      crown: 'Couronne Zircone Monolithique',
      rootcanal: 'Dévitalisation Microscope + Composite',
      cleaning: 'Détartrage Ultrason + Radio 3D',
    },
    slots: [
      'Demain 9h30 (Navette Frontière)',
      'Samedi 10h00 (Créneau Week-end)',
      'Lundi 11h15 (Bilan + Scan 3D)',
    ],
  },
  de: {
    borderBadge: '5 Min. zur Grenze Calexico • Justo Sierra',
    reviewsBadge: '4.9★ (340+ Bewertungen)',
    zeroHiddenTitle: 'Keine versteckten Kosten',
    zeroHiddenSub: 'Schriftlicher Kostenplan vorab',
    sterilTitle: 'UABC-Spezialisten & ADA-Standard',
    sterilSub: 'Inkl. 3D-CBCT-Scan & Digital-Röntgen',
    aiTitle: '24/7 Mehrsprachiger KI-Concierge',
    aiSub: 'Röntgenbilder per WhatsApp senden',
    selectTitle: '1. Behandlung wählen (Transparente Preise)',
    estimateTitle: 'Detaillierter Kostenvoranschlag',
    saveLabel: 'Ersparnis vs. USA',
    usAvg: 'US-Durchschnitt:',
    ourPrice: 'BajaSmile Preis:',
    slotLabel: 'Wunschtermin:',
    bookBtn: 'Preis per WhatsApp KI sichern',
    bookedTitle: 'WhatsApp KI-Termin bestätigt!',
    bookedSub: 'Schriftlicher Behandlungsplan ohne Aufpreis reserviert.',
    shuttle: 'Kostenloser Grenz-Shuttle',
    treatments: {
      implant: 'Titan-Zahnimplantat + Krone',
      crown: 'Vollkeramik-Zirkonkrone',
      rootcanal: 'Mikroskop-Wurzelbehandlung',
      cleaning: 'Ultraschall-Reinigung + 3D-Röntgen',
    },
    slots: [
      'Morgen 9:30 Uhr (Grenz-Shuttle)',
      'Samstag 10:00 Uhr (Wochenendtermin)',
      'Montag 11:15 Uhr (Beratung + 3D-Scan)',
    ],
  },
  ja: {
    borderBadge: 'カレクシコ国境から5分 • Justo Sierra',
    reviewsBadge: '4.9★ (340+件の高評価)',
    zeroHiddenTitle: '追加料金なし保証',
    zeroHiddenSub: '治療前に書面で見積書を提示',
    sterilTitle: 'UABC専門医 + ADA滅菌基準',
    sterilSub: '3D CTスキャン・デジタルX線込み',
    aiTitle: '24時間多言語AIコンシェルジュ',
    aiSub: 'WhatsAppでX線写真を送って即時見積',
    selectTitle: '1. 治療メニューを選択（明朗会計）',
    estimateTitle: '詳細お見積り',
    saveLabel: '米国比節約',
    usAvg: '米国平均価格:',
    ourPrice: 'BajaSmile 価格:',
    slotLabel: 'ご希望日時:',
    bookBtn: 'WhatsApp AIで見積を確定する',
    bookedTitle: 'WhatsApp AI予約が完了しました！',
    bookedSub: '書面プランを予約済み（追加費用なし）。',
    shuttle: '国境無料送迎あり',
    treatments: {
      implant: 'チタン製インプラント + クラウン',
      crown: 'ジルコニアセラミッククラウン',
      rootcanal: 'マイクロスコープ根管治療',
      cleaning: '超音波クリーニング + 3D X線',
    },
    slots: [
      '明日 9:30 AM（国境送迎）',
      '土曜 10:00 AM（週末枠）',
      '月曜 11:15 AM（診察 + 3D撮影）',
    ],
  },
};

export const TALLER_I18N: Record<
  LangCode,
  {
    mapsBadge: string;
    title: string;
    tryFolio: string;
    liveTracking: string;
    stages: string[];
    approvedBudget: string;
    parts: string;
    labor: string;
    total: string;
    bookTitle: string;
    bookDesc: string;
    bookBtn: string;
    bookedTitle: string;
  }
> = {
  es: {
    mapsBadge: '4.9★ Google Maps (Sin cobros sorpresa)',
    title: 'AutoDiagnóstico Cachanilla — Taller Transparente',
    tryFolio: 'Probar folio en vivo:',
    liveTracking: 'Seguimiento en Vivo:',
    stages: ['Diagnóstico', 'Foto + Presupuesto', 'En Taller', 'Listo para Recoger'],
    approvedBudget: 'Presupuesto Aprobado (Sin Cambios Ocultos)',
    parts: 'Refacciones originales:',
    labor: 'Mano de obra certificada:',
    total: 'Total garantizado:',
    bookTitle: 'Agendar Revisión por WhatsApp',
    bookDesc: 'El cliente elige servicio, recibe rango real y confirma cita en 30 seg.',
    bookBtn: 'Solicitar Cita + Folio por WhatsApp',
    bookedTitle: '¡Pre-folio enviado por WhatsApp!',
  },
  en: {
    mapsBadge: '4.9★ Google Maps (No Surprise Charges)',
    title: 'AutoDiagnóstico Cachanilla — Transparent Shop',
    tryFolio: 'Test live ticket:',
    liveTracking: 'Live Vehicle Tracker:',
    stages: ['Diagnostic', 'Photo + Quote', 'In Repair', 'Ready for Pickup'],
    approvedBudget: 'Approved Estimate (Zero Hidden Fees)',
    parts: 'OEM Parts:',
    labor: 'Certified Labor:',
    total: 'Guaranteed Total:',
    bookTitle: 'Book Inspection via WhatsApp',
    bookDesc: 'Pick a service, get transparent pricing, and book in 30 seconds.',
    bookBtn: 'Request Appointment + Ticket via WhatsApp',
    bookedTitle: 'Pre-ticket sent via WhatsApp!',
  },
  zh: {
    mapsBadge: '4.9★ Google 地图好评（无隐藏收费）',
    title: 'AutoDiagnóstico Cachanilla — 透明修车厂',
    tryFolio: '测试工单:',
    liveTracking: '实时维修追踪:',
    stages: ['检测中', '照片+报价', '维修中', '可取车'],
    approvedBudget: '已批准报价（零隐藏费用）',
    parts: '原厂配件:',
    labor: '认证人工费:',
    total: '保障总价:',
    bookTitle: '通过 WhatsApp 预约检测',
    bookDesc: '选择项目，获取透明价格，30 秒内确认预约。',
    bookBtn: 'WhatsApp 获取预约与工单号',
    bookedTitle: '预工单已通过 WhatsApp 发送！',
  },
  fr: {
    mapsBadge: '4.9★ Google Maps (Zéro Frais Cachés)',
    title: 'AutoDiagnóstico Cachanilla — Garage Transparent',
    tryFolio: 'Tester dossier :',
    liveTracking: 'Suivi Véhicule en Direct :',
    stages: ['Diagnostic', 'Photo + Devis', 'En Atelier', 'Prêt à Retirer'],
    approvedBudget: 'Devis Approuvé (Sans Surprise)',
    parts: 'Pièces d’origine :',
    labor: 'Main-d’œuvre certifiée :',
    total: 'Total garanti :',
    bookTitle: 'Prendre RDV sur WhatsApp',
    bookDesc: 'Choisissez le service et confirmez votre rendez-vous en 30 sec.',
    bookBtn: 'Demander RDV + Suivi WhatsApp',
    bookedTitle: 'Pré-dossier envoyé sur WhatsApp !',
  },
  de: {
    mapsBadge: '4.9★ Google Maps (Keine Überraschungen)',
    title: 'AutoDiagnóstico Cachanilla — Transparente Werkstatt',
    tryFolio: 'Ticket testen:',
    liveTracking: 'Live-Fahrzeugstatus:',
    stages: ['Diagnose', 'Foto + Angebot', 'In Arbeit', 'Abholbereit'],
    approvedBudget: 'Genehmigter Kostenvoranschlag',
    parts: 'Originalteile:',
    labor: 'Zertifizierte Arbeit:',
    total: 'Garantierter Gesamtpreis:',
    bookTitle: 'Termin per WhatsApp buchen',
    bookDesc: 'Service wählen, klaren Preis sehen und in 30 Sek. buchen.',
    bookBtn: 'Termin + Ticket per WhatsApp anfordern',
    bookedTitle: 'Vorab-Ticket per WhatsApp gesendet!',
  },
  ja: {
    mapsBadge: '4.9★ Googleマップ（追加請求なし）',
    title: 'AutoDiagnóstico Cachanilla — 明朗会計整備工場',
    tryFolio: '伝票テスト:',
    liveTracking: 'リアルタイム作業状況:',
    stages: ['診断', '写真+見積', '作業中', '引渡可能'],
    approvedBudget: '承認済み見積（追加料金なし）',
    parts: '純正部品:',
    labor: '認定工賃:',
    total: '保証合計:',
    bookTitle: 'WhatsAppで点検予約',
    bookDesc: 'メニューを選び、明確な価格で30秒予約。',
    bookBtn: 'WhatsAppで予約と伝票を請求',
    bookedTitle: '仮伝票をWhatsAppで送信しました！',
  },
};

export const B2B_I18N: Record<
  LangCode,
  {
    catalogTitle: string;
    perUnit: string;
    rfqTitle: string;
    parkLabel: string;
    volumeLabel: string;
    fobLabel: string;
    sendBtn: string;
    sentTitle: string;
    products: Record<string, string>;
  }
> = {
  es: {
    catalogTitle: 'Catálogo Técnico y Cumplimiento',
    perUnit: 'por unidad',
    rfqTitle: 'Cotizador RFQ Industrial',
    parkLabel: 'Parque Industrial de Entrega:',
    volumeLabel: 'Volumen de Pedido:',
    fobLabel: 'Estimado FOB Mexicali:',
    sendBtn: 'Enviar RFQ Formal + Ficha Técnica',
    sentTitle: '¡RFQ Generado para Compras!',
    products: {
      'BP-ESD-400': 'Charola Antiestática ESD para Electrónica/Médica',
      'BP-PAL-HT': 'Tarima Tratada NIMF-15 Exportación EE. UU.',
      'MRO-PPE-90': 'Kit Consumibles MRO & EPP Línea Ensamble',
    },
  },
  en: {
    catalogTitle: 'Technical Catalog & Spec Compliance',
    perUnit: 'per unit',
    rfqTitle: 'Instant RFQ Builder',
    parkLabel: 'Delivery Industrial Park:',
    volumeLabel: 'Order Volume:',
    fobLabel: 'Est. FOB Mexicali:',
    sendBtn: 'Generate Formal RFQ + Spec Sheet',
    sentTitle: 'RFQ Dispatched to Plant & US Corp!',
    products: {
      'BP-ESD-400': 'Cleanroom ESD Thermoformed Tray (Medical/Electronics)',
      'BP-PAL-HT': 'ISPM-15 Heat-Treated Export Pallet (48x40)',
      'MRO-PPE-90': 'Assembly Line MRO & PPE Safety Kit',
    },
  },
  zh: {
    catalogTitle: '技术目录与合规认证',
    perUnit: '单价',
    rfqTitle: '工业 RFQ 即时报价器',
    parkLabel: '交货工业园区:',
    volumeLabel: '采购数量:',
    fobLabel: 'Mexicali FOB 预估:',
    sendBtn: '生成正式 RFQ + 技术规格书',
    sentTitle: 'RFQ 已发送至工厂与采购部！',
    products: {
      'BP-ESD-400': '洁净室 ESD 防静电吸塑托盘（医疗/电子）',
      'BP-PAL-HT': 'ISPM-15 热处理出口木托盘 (48x40)',
      'MRO-PPE-90': '产线 MRO 耗材与 PPE 安全套装',
    },
  },
  fr: {
    catalogTitle: 'Catalogue Technique & Conformité',
    perUnit: 'par unité',
    rfqTitle: 'Générateur RFQ Industriel',
    parkLabel: 'Parc Industriel de Livraison :',
    volumeLabel: 'Volume de Commande :',
    fobLabel: 'Est. FOB Mexicali :',
    sendBtn: 'Générer RFQ Formel + Fiche Technique',
    sentTitle: 'RFQ envoyé à l’usine et au siège !',
    products: {
      'BP-ESD-400': 'Plateau ESD Salle Blanche (Médical/Électronique)',
      'BP-PAL-HT': 'Palette Export Traitée NIMP-15 (48x40)',
      'MRO-PPE-90': 'Kit MRO & EPI Ligne d’Assemblage',
    },
  },
  de: {
    catalogTitle: 'Technischer Katalog & Zertifizierung',
    perUnit: 'pro Einheit',
    rfqTitle: 'Sofort-RFQ-Konfigurator',
    parkLabel: 'Liefer-Industriepark:',
    volumeLabel: 'Bestellmenge:',
    fobLabel: 'Gesch. FOB Mexicali:',
    sendBtn: 'Formelles RFQ + Datenblatt senden',
    sentTitle: 'RFQ an Werk & Zentrale gesendet!',
    products: {
      'BP-ESD-400': 'Reinraum-ESD-Tray (Medizin/Elektronik)',
      'BP-PAL-HT': 'ISPM-15 Exportpalette hitzebehandelt',
      'MRO-PPE-90': 'MRO & PSA Sicherheits-Kit für Fertigung',
    },
  },
  ja: {
    catalogTitle: '技術カタログ・規格準拠',
    perUnit: '単価',
    rfqTitle: '即時 RFQ 見積ビルダー',
    parkLabel: '納品工業団地:',
    volumeLabel: '発注数量:',
    fobLabel: 'Mexicali FOB 概算:',
    sendBtn: '正式 RFQ + 仕様書を発行',
    sentTitle: '工場・米国本社へ RFQ を送信しました！',
    products: {
      'BP-ESD-400': 'クリーンルーム用 ESD トレー（医療・電子）',
      'BP-PAL-HT': 'ISPM-15 熱処理済み輸出パレット (48x40)',
      'MRO-PPE-90': '組立ライン用 MRO・安全保護具キット',
    },
  },
};
