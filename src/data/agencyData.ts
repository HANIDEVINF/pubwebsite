import { PortfolioProject, ServiceItem } from '../types';

export const HERO_IMAGE = new URL('../assets/images/hero_agency_architecture_1793038651630.webp', import.meta.url).href;
export const SHOWCASE_TADJMEEL = new URL('../assets/images/preview_tadjmeel_clinica_1793039693501.webp', import.meta.url).href;
export const SHOWCASE_ERP_DZD = new URL('../assets/images/preview_dzd_enterprise_erp_1793039694101.webp', import.meta.url).href;
export const SHOWCASE_ALLURE = new URL('../assets/images/preview_allure_homme_1793039695042.webp', import.meta.url).href;
export const SHOWCASE_AURA = new URL('../assets/images/preview_aura_retail_os_1793039695379.webp', import.meta.url).href;
export const SHOWCASE_AI_IMAGE = new URL('../assets/images/showcase_ai_automation_1793038651515.webp', import.meta.url).href;
export const HERO_AI_INTERFACE = new URL('../assets/images/hero_ai_client_interface_1793045246477.webp', import.meta.url).href;
export const HERO_CLINICAL_ECOM = new URL('../assets/images/hero_clinical_ecom_suite_1793045246522.webp', import.meta.url).href;
export const SHOWCASE_LOGICIEL_IMAGE = SHOWCASE_ERP_DZD;
export const SHOWCASE_WEB_IMAGE = SHOWCASE_TADJMEEL;

export const AGENCY_SERVICES: ServiceItem[] = [
  {
    id: 'websites',
    title: 'High-Conversion Web Platforms & E-Commerce',
    titleFr: 'Plateformes Web Haute Performance & E-Commerce',
    titleAr: 'منصات الويب عالية التحويل والتجارة الرقمية',
    tagline: 'Sartorial E-Commerce, Clinical Portals & 58-Wilaya Logistics',
    taglineFr: 'E-Commerce Sartorial, Portails Médicaux & Livraison 58 Wilayas',
    taglineAr: 'تجارة إلكترونية راقية، بوابات عيادات وتوصيل 58 ولاية',
    description:
      'Ultra-fast, bespoke web storefronts and digital client portals with sub-second page loads, custom checkout funnels, WhatsApp instant ordering, and nationwide 58-wilaya cash-on-delivery (COD) integration.',
    descriptionFr:
      'Boutiques en ligne sur-mesure et portails clients ultra-rapides, avec tunnels de commande optimisés, validation WhatsApp instantanée et livraison 58 wilayas contre remboursement.',
    descriptionAr:
      'واجهات متاجر وبوابات عملاء رقمية فائقة السرعة بزمن تحميل أقل من ثانية، ومسارات شراء مخصصة مع طلب مباشر عبر واتساب وتوصيل لـ 58 ولاية مع الدفع عند الاستلام.',
    deliverables: [
      'Next.js 16 & React Full-Stack Platforms with Sub-Second Page Speeds',
      'Direct WhatsApp Ordering & 58-Wilaya Cash-On-Delivery Checkout',
      'Interactive Medical & Aesthetic Booking Workspaces (Tadjmeel Clinica)',
      'High-End Fashion & Multi-Vertical Luxury Retail Storefronts',
    ],
    deliverablesFr: [
      'Plateformes Next.js 16 & React avec temps de chargement inférieur à la seconde',
      'Commande WhatsApp directe et paiement à la livraison sur 58 wilayas',
      'Espaces de prise de rendez-vous médical et esthétique (Tadjmeel Clinica)',
      'Boutiques de luxe sartoriales et commerce multi-catégories',
    ],
    deliverablesAr: [
      'منصات متكاملة بتقنيات Next.js 16 و React بسرعة فائقة تحت الثانية',
      'طلب فوري عبر واتساب والدفع عند الاستلام بـ 58 ولاية',
      'مساحة حجز متكاملة للعيادات والمراكز الطبية (Tadjmeel Clinica)',
      'متاجر راقية للأزياء والتجارة متعددة الفئات',
    ],
    technologies: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'PostgreSQL'],
    highlightMetric: {
      value: '< 0.8s',
      label: 'Average Mobile First-Contentful Paint',
      labelFr: 'Temps de premier affichage mobile',
      labelAr: 'متوسط زمن العرض الأول للجوال',
    },
    image: SHOWCASE_TADJMEEL,
  },
  {
    id: 'logiciel',
    title: 'Enterprise Logiciel & Multi-Role ERP Suites',
    titleFr: 'Logiciels Métier & Suites ERP Multi-Rôles',
    titleAr: 'برمجيات المؤسسات وأنظمة ERP متعددة الأدوار',
    tagline: 'Custom Desktop Software, POS Terminals & G50 Fiscal Ledgers',
    taglineFr: 'Logiciels de Bureau, Terminaux Point de Vente & Fiscalité G50',
    taglineAr: 'برمجيات سطح المكتب، نقاط بيع POS ودفاتر G50 الجبائية',
    description:
      'Tailor-made multi-role business software (Electron desktop & cloud) designed for retail, healthcare, and enterprise management. Featuring role-segregated workspaces (Gérant, Caissier POS, Magasinier, Comptable G50), offline resilience, and automated fiscal reporting in DZD.',
    descriptionFr:
      'Logiciels métier multi-rôles sur-mesure (bureau Electron & cloud) pour le commerce, la santé et l’industrie. Espaces étanches par rôle (Gérant, Caissier POS, Magasinier Stock, Comptable Fiscal G50) et reporting automatisé en DZD.',
    descriptionAr:
      'برمجيات أعمال متكاملة لسطح المكتب والسحابة للمتاجر والمراكز الطبية والشركات. مساحات عمل معزولة حسب الدور (مدير، كاشير POS، أمين مخزن، محاسب ضريبي) مع تقارير ضريبية آلية بالدينار الجزائري.',
    deliverables: [
      'Multi-Role Electron Desktop Suites (Doctor & Receptionist Workspaces)',
      'Enterprise DZD ERP with Real-Time POS Cashier & Magasinier Inventory',
      'Official Algerian G50 Fiscal Ledger & Automated Tax Deduction Reports',
      'Multi-Tenant Data Partitioning with Role-Based Access Control (RBAC)',
    ],
    deliverablesFr: [
      'Suites bureautiques Electron multi-rôles (Postes Médecin & Réceptionniste)',
      'ERP d’entreprise en DZD avec caisse POS en direct et gestion de stock magasinier',
      'Livre fiscal officiel G50 et calcul automatisé des déductions fiscales',
      'Partitionnement multi-locataire avec contrôle d’accès strict (RBAC)',
    ],
    deliverablesAr: [
      'برمجيات مكتبية Electron متعددة الأدوار (مكتب الطبيب ومكتب الاستقبال)',
      'نظام ERP للمؤسسات بالدينار مع كاشير POS لحظي وإدارة المخزون',
      'الدفتر الجبائي الرسمي الجزائري G50 والخصومات الضريبية التلقائية',
      'توزيع الصلاحيات وعزل البيانات المتعددة للشركات (RBAC)',
    ],
    technologies: ['Electron', 'React', 'TypeScript', 'DZD Currency Engine', 'PostgreSQL', 'SQLite Offline', 'PDFKit'],
    highlightMetric: {
      value: '100% DZD',
      label: 'Multi-Role Algerian ERP & G50 Fiscal Engine',
      labelFr: 'Moteur ERP algérien complet & fiscalité G50',
      labelAr: 'نظام ERP جزائري متكامل بالدينار مع الجباية G50',
    },
    image: SHOWCASE_ERP_DZD,
  },
  {
    id: 'mobile',
    title: 'Mobile Commerce & Responsive Touch Apps',
    titleFr: 'Applications Mobiles & Commerce Tactile',
    titleAr: 'تطبيقات ومتاجر الجوال التفاعلية السريعة',
    tagline: 'Fluid Native-Speed Storefronts & Real-Time Logistics Trackers',
    taglineFr: 'Boutiques Mobiles Fluides & Suivi Logistique Temps Réel',
    taglineAr: 'متاجر جوال سريعة وتتبع مباشر لحركة الشحنات',
    description:
      'Ultra-responsive mobile experiences engineered for thumb-friendly shopping, instant cart slide-overs, live carrier tracking across 58 wilayas, and offline inventory verification for warehouse staff.',
    descriptionFr:
      'Expériences mobiles ultra-réactives avec navigation tactile optimisée, paniers latéraux instantanés, suivi des colis sur 58 wilayas et inventaire hors-ligne pour magasiniers.',
    descriptionAr:
      'تجارب تسوق جوال فائقة السلاسة صُممت لسهولة التصفح، مع سلة شراء جانبية فورية، وتتبع مباشر للطرود عبر 58 ولاية، وتدقيق المخزون دون اتصال بالمستودعات.',
    deliverables: [
      'Progressive Web Apps (PWA) with Offline Touch Workspaces',
      'Optimized Mobile Checkout with One-Tap WhatsApp Dispatch',
      'Real-Time Driver & Carrier Logistics Tracking (ZR Express, Yalidine API)',
      'Barcode & QR Code Scanning for Warehouse Magasiniers',
    ],
    deliverablesFr: [
      'Applications PWA avec espaces de travail tactiles hors-ligne',
      'Tunnel d’achat mobile optimisé avec commande WhatsApp en 1 clic',
      'Suivi logistique en direct des transporteurs (ZR Express, Yalidine)',
      'Scan de codes-barres et QR codes pour magasiniers',
    ],
    deliverablesAr: [
      'تطبيقات ويب تقدمية (PWA) مع واجهات لمس سريعة تعمل دون إنترنت',
      'إتمام شراء محسن للجوال مع تأكيد مباشر عبر واتساب بنقرة واحدة',
      'تتبع مباشر للشحنات مع شركات التوصيل (ZR Express و Yalidine)',
      'مسح الباركود ورمز الاستجابة السريعة QR لأمناء المخازن',
    ],
    technologies: ['React Native', 'TypeScript', 'Tailwind CSS', 'PWA Service Workers', 'Camera API', 'REST API'],
    highlightMetric: {
      value: '60 FPS',
      label: 'Smooth Mobile Cart & Navigation Transitions',
      labelFr: 'Transitions d’achat et de panier fluides',
      labelAr: 'سلاسة تامة في سلة الشراء والتنقل 60 FPS',
    },
    image: SHOWCASE_ALLURE,
  },
  {
    id: 'ai-automation',
    title: 'AI Automation Systems for Operations & Customer Service',
    titleFr: 'Systèmes d’Automatisation IA (Support & Opérations)',
    titleAr: 'أنظمة الأتمتة بالذكاء الاصطناعي للعمليات وخدمة العملاء',
    tagline: 'Autonomous WhatsApp Ordering, Document OCR & ERP Sync',
    taglineFr: 'Commande WhatsApp Autonome, OCR Factures & Synchro ERP',
    taglineAr: 'أتمتة الطلبات عبر واتساب، قراءة الفواتير ومزامنة الـ ERP',
    description:
      'Intelligent operational automations that handle 75%+ of customer inquiries autonomously, parse invoices and delivery manifests using neural OCR, and synchronize sales with your internal ERP without human intervention.',
    descriptionFr:
      'Automatisations intelligentes qui traitent plus de 75% des demandes clients en autonomie, extraient les factures et bordereaux par OCR neuronal et synchronisent les ventes avec votre ERP.',
    descriptionAr:
      'أتمتة تشغيلية ذكية تتولى أكثر من 75% من استفسارات العملاء ذاتياً، وتستخرج بيانات الفواتير وبوالص الشحن عبر الذكاء البصري، وتزامن المبيعات مع نظام الـ ERP بدون تدخل بشري.',
    deliverables: [
      '24/7 Autonomous WhatsApp & Web Customer Support AI Agents',
      'Neural OCR Invoice, Bon de Commande & Delivery Slip Data Extraction',
      'Automated Inventory Stock Rebalancing Alerts & Carrier Webhooks',
      'Human-in-the-Loop Verification Console with Audit Trail',
    ],
    deliverablesFr: [
      'Agents de support IA 24/7 sur WhatsApp et site web',
      'Extraction neuronale OCR de factures, bons de commande et bordereaux',
      'Alertes automatiques de réapprovisionnement et webhooks transporteurs',
      'Console de supervision humaine avec journalisation complète',
    ],
    deliverablesAr: [
      'وكلاء ذكاء اصطناعي 24/7 لخدمة العملاء على واتساب والويب',
      'استخراج بيانات الفواتير وأوامر الشراء وبوالص الشحن بالـ OCR',
      'تنبيهات تلقائية لإعادة ملء المخزون وربط Webhooks شركات التوصيل',
      'لوحة تحكم للمراقبة البشرية وسجل تدقيق شامل',
    ],
    technologies: ['Gemini 2.5 Flash', 'FastAPI', 'Python', 'Node.js', 'WhatsApp Cloud API', 'Webhooks'],
    highlightMetric: {
      value: '76.4%',
      label: 'Average Support Ticket Deflection Rate',
      labelFr: 'Taux moyen de résolution autonome',
      labelAr: 'معدل الحل الذاتي التلقائي للاستفسارات',
    },
    image: SHOWCASE_AI_IMAGE,
  },
];

// USER'S REAL PRODUCTION CLIENT PROJECTS (Non-AI, actual commercial deployments)
export const REAL_CLIENT_PROJECTS: PortfolioProject[] = [
  {
    id: 'clinicatajmeel',
    title: 'Tadjmeel Clinica — Aesthetic Medicine & Doctor Suite',
    category: 'websites',
    summary:
      'Official aesthetic medicine platform & multi-role Electron desktop suite (Doctor & Receptionist workspaces) deployed for a premier clinic in Algiers.',
    fullDescription:
      'Client production medical platform and bespoke software suite for Tadjmeel Clinica in Algiers. Features an ultra-luxurious clinical patient website (Splendor X laser hair removal, HydraFacial, LifU LinearZ contouring) paired with an internal multi-role Electron desktop application managing doctor consultations, treatment histories, patient records, and receptionist appointment scheduling.',
    client: 'Tadjmeel Clinica (Algiers)',
    tags: ['Aesthetic Medicine', 'Client Production', 'Electron Desktop Suite', 'React', 'TypeScript', 'Healthcare CRM'],
    metrics: [
      { label: 'Platform Deployment', value: 'Algiers Clinic' },
      { label: 'Workspaces', value: 'Doctor & Receptionist' },
      { label: 'Performance', value: '99 Lighthouse' },
    ],
    image: SHOWCASE_TADJMEEL,
    liveDemoUrl: 'https://tadjmeel-clinica.vercel.app/',
    stars: 5,
    language: 'TypeScript',
    source: 'custom',
    featured: true,
  },
  {
    id: 'ecom-dashboard',
    title: 'Enterprise DZD Business ERP, POS & G50 Fiscal Suite',
    category: 'logiciel',
    summary:
      'Multi-tenant Algerian enterprise management software in DZD with dedicated role-specific interfaces (Gérant, Caissier POS, Magasinier Stock, Comptable G50) and 58-Wilaya logistics.',
    fullDescription:
      'Full-stack enterprise business logiciel engineered specifically for Algerian commerce and retail operations. Features dedicated role-specific interfaces: Owner (Gérant) business analytics, real-time POS Cashier checkout terminal, Magasinier warehouse inventory ledger, and an official Comptable G50 fiscal tax deduction ledger. Complete with 58-wilaya carrier tracking and multi-tenant cloud persistence.',
    client: 'Algerian Commercial Enterprises',
    tags: ['Enterprise Logiciel', 'Algerian ERP in DZD', 'POS Cashier Terminal', 'G50 Fiscal Ledger', '58-Wilaya Logistics'],
    metrics: [
      { label: 'Currency & Tax', value: 'DZD (DA) + G50' },
      { label: 'Staff Roles', value: '4 Dedicated Workspaces' },
      { label: 'Coverage', value: '58 Wilayas' },
    ],
    image: SHOWCASE_ERP_DZD,
    liveDemoUrl: 'https://ecom-dashboard-pink-rho.vercel.app/',
    stars: 8,
    language: 'TypeScript',
    source: 'custom',
    featured: true,
  },
  {
    id: 'allure-homme',
    title: 'ALLURE HOMME — Luxury Sartorial Boutique & OS Gérant',
    category: 'websites',
    summary:
      'Editorial menswear e-commerce storefront & real-time inventory management system with 58-wilaya cash-on-delivery and WhatsApp checkout.',
    fullDescription:
      'High-fashion retail e-commerce platform built for ALLURE HOMME in Sidi Bel Abbès. Showcases bespoke sartorial suits, Italian blazers, and luxury knitwear. Integrates a streamlined slide-over cart with instant WhatsApp order dispatch, nationwide 58-wilaya cash-on-delivery logistics, and a secure back-office store manager operating system (OS Gérant).',
    client: 'ALLURE HOMME (Sidi Bel Abbès)',
    tags: ['Luxury E-Commerce', 'Sartorial Fashion', 'WhatsApp Checkout', '58-Wilaya COD', 'OS Gérant Back-Office'],
    metrics: [
      { label: 'Order Dispatch', value: 'Instant WhatsApp' },
      { label: 'Delivery Scope', value: '58 Wilayas COD' },
      { label: 'Store Operations', value: 'OS Gérant Included' },
    ],
    image: SHOWCASE_ALLURE,
    liveDemoUrl: 'https://allure-store-rust.vercel.app/',
    stars: 4,
    language: 'TypeScript',
    source: 'custom',
    featured: true,
  },
  {
    id: 'aura-luxury-commerce',
    title: 'AURA — Multi-Industry Luxury Commerce & Retail OS',
    category: 'logiciel',
    summary:
      '5-vertical commercial retail suite (Eyewear, Apparel, Gourmet, Electronics, Accessories) featuring custom client storefronts and owner desktop logiciels with PDF financial reports.',
    fullDescription:
      'Comprehensive commercial software suite covering five distinct retail verticals: luxury eyewear, fashion apparel, gourmet gastronomy, electronics, and accessories. Provides client-facing high-conversion storefronts paired with an owner desktop software for stock control, profit margins, and one-click PDF financial exports.',
    client: 'AURA Retail Group',
    tags: ['Multi-Industry Commerce', 'Desktop Logiciel', '5 Commercial Verticals', 'PDF Financial Export', 'Inventory OS'],
    metrics: [
      { label: 'Verticals', value: '5 Commercial Sectors' },
      { label: 'Financial Audits', value: 'Automated PDF' },
      { label: 'Stock Sync', value: 'Real-Time' },
    ],
    image: SHOWCASE_AURA,
    stars: 6,
    language: 'TypeScript',
    source: 'custom',
    featured: true,
  },
  {
    id: 'gkstore-algiers',
    title: 'GK STORE Algiers — Menswear Storefront & OS Gérant',
    category: 'websites',
    summary:
      'Old Money style menswear e-commerce storefront in Birkhadem, Algiers with store manager operating system, 58-wilaya logistics, and WhatsApp ordering.',
    fullDescription:
      'Boutique menswear e-commerce platform and inventory management system designed for GK STORE in Birkhadem, Algiers. Delivers classic tailoring, knitted cardigans, and sartorial trousers with fast mobile checkout, WhatsApp ordering, and real-time inventory synchronization across physical and digital sales channels.',
    client: 'GK STORE (Birkhadem, Algiers)',
    tags: ['Menswear E-Commerce', 'Old Money Sartorial', 'Algiers Retail', '58-Wilaya Logistics', 'Stock Analytics'],
    metrics: [
      { label: 'Location', value: 'Birkhadem, Algiers' },
      { label: 'Checkout', value: 'WhatsApp + COD' },
      { label: 'Inventory', value: 'Multi-Channel Sync' },
    ],
    image: SHOWCASE_ALLURE,
    liveDemoUrl: 'https://gk-store-nu.vercel.app/',
    stars: 3,
    language: 'TypeScript',
    source: 'custom',
  },
  {
    id: 'casual-29-mascara',
    title: 'CASUAL 29 — Menswear & Retail Operations OS',
    category: 'websites',
    summary:
      'Retail e-commerce platform & back-office inventory suite built for Mascara retail operations with 58-wilaya delivery tracking.',
    fullDescription:
      'Complete digital storefront and operational back-office built for CASUAL 29. Features responsive product showcases, size variant selection, rapid WhatsApp order dispatch, and staff stock management tools.',
    client: 'CASUAL 29 (Mascara)',
    tags: ['E-Commerce Platform', 'Retail Back-Office', 'WhatsApp Orders', 'Mascara Retail'],
    metrics: [
      { label: 'Retail Store', value: 'Mascara Operations' },
      { label: 'Order Flow', value: 'WhatsApp Fast-Track' },
      { label: 'Logistics', value: '58 Wilayas' },
    ],
    image: SHOWCASE_AURA,
    stars: 2,
    language: 'TypeScript',
    source: 'custom',
  },
  {
    id: 'educational-platform',
    title: 'Educational Platform — Online Learning & Course Management',
    titleFr: 'Plateforme Éducative — Cours en Ligne & Gestion',
    titleAr: 'منصة تعليمية — دورات وإدارة أونلاين',
    category: 'websites',
    summary: 'Online learning platform where students follow courses and teachers manage content, with a clean, fast and mobile-friendly experience.',
    summaryFr: 'Plateforme d’apprentissage en ligne : les étudiants suivent des cours et les enseignants gèrent leurs contenus, avec une expérience rapide et mobile.',
    summaryAr: 'منصة تعلم إلكترونية يتابع فيها الطلاب الدورات ويدير المعلمون المحتوى بتجربة سريعة وسلسة على الجوال.',
    fullDescription: 'Educational web platform for online courses and learning management.',
    client: 'Client project',
    tags: ['Education', 'Web Platform', 'Responsive'],
    metrics: [],
    image: '',
    liveDemoUrl: 'https://educational-platform-six-dusky.vercel.app/',
    source: 'custom',
  },
  {
    id: 'medical-platform',
    title: 'Medical Platform — Patient Booking & Clinic Presence',
    titleFr: 'Plateforme Médicale — Rendez-vous Patients & Présence Digitale',
    titleAr: 'منصة طبية — حجز المرضى وحضور رقمي للعيادة',
    category: 'websites',
    summary: 'Medical web platform that presents the practice, its services and lets patients get in touch and book with ease.',
    summaryFr: 'Plateforme médicale qui présente le cabinet et ses services et permet aux patients de le contacter et de réserver facilement.',
    summaryAr: 'منصة طبية تعرّف بالعيادة وخدماتها وتتيح للمرضى التواصل والحجز بسهولة.',
    fullDescription: 'Medical web platform for patient information and appointment booking.',
    client: 'Client project',
    tags: ['Healthcare', 'Web Platform', 'Booking'],
    metrics: [],
    image: '',
    liveDemoUrl: 'https://medical-platform-self.vercel.app/',
    source: 'custom',
  },
  {
    id: 'maison-orea',
    title: 'MAISON ORÉA — Gourmet Food Website',
    titleFr: 'MAISON ORÉA — Site Gastronomique',
    titleAr: 'MAISON ORÉA — موقع مطعم راقٍ',
    category: 'websites',
    summary: 'Elegant food brand website with an appetizing menu showcase, built to turn visitors into customers.',
    summaryFr: 'Site élégant pour une marque culinaire, avec une carte appétissante, pensé pour transformer les visiteurs en clients.',
    summaryAr: 'موقع أنيق لعلامة طعام مع عرض شهي للقائمة، مصمم لتحويل الزوار إلى عملاء.',
    fullDescription: 'Premium food and restaurant brand website.',
    client: 'Client project',
    tags: ['Food & Restaurant', 'Brand Website', 'Responsive'],
    metrics: [],
    image: '',
    liveDemoUrl: 'https://food-website-three-mu.vercel.app/',
    source: 'custom',
  },
  {
    id: 'maison-verault',
    title: 'MAISON VÉRAULT — Luxury Eyewear Storefront',
    titleFr: 'MAISON VÉRAULT — Boutique de Lunettes de Luxe',
    titleAr: 'MAISON VÉRAULT — متجر نظارات فاخر',
    category: 'websites',
    summary: 'Luxury eyewear storefront with a refined product showcase and a smooth shopping experience.',
    summaryFr: 'Boutique de lunettes de luxe avec une vitrine produit raffinée et un parcours d’achat fluide.',
    summaryAr: 'متجر نظارات فاخر بعرض منتجات راقٍ وتجربة شراء سلسة.',
    fullDescription: 'Luxury eyewear e-commerce storefront.',
    client: 'Client project',
    tags: ['Luxury Retail', 'E-Commerce', 'Responsive'],
    metrics: [],
    image: '',
    liveDemoUrl: 'https://glasses-livid-sigma.vercel.app/',
    source: 'custom',
  },
];

export const INITIAL_PROJECTS: PortfolioProject[] = REAL_CLIENT_PROJECTS;
