import { PortfolioProject, ServiceItem } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_agency_architecture_1793038651630.jpg';
export const SHOWCASE_AI_IMAGE = '/src/assets/images/showcase_ai_automation_1793038651515.jpg';
export const SHOWCASE_LOGICIEL_IMAGE = '/src/assets/images/showcase_mobile_logiciel_1793038652442.jpg';
export const SHOWCASE_WEB_IMAGE = '/src/assets/images/showcase_web_platform_1793038652725.jpg';

export const AGENCY_SERVICES: ServiceItem[] = [
  {
    id: 'ai-automation',
    title: 'AI Automation Systems',
    titleFr: 'Systèmes d’Automatisation IA',
    tagline: 'Autonomous Customer Service & Operations Orchestration',
    taglineFr: 'Service Client Autonome & Orchestration Opérationnelle',
    description:
      'We design and deploy proprietary AI agents that handle 70%+ of customer support interactions autonomously, parse complex unstructured documents, and automate repetitive back-office operations across ERPs and CRMs.',
    descriptionFr:
      'Nous concevons et déployons des agents IA propriétaires capables de traiter plus de 70% des demandes de support client en autonomie, de traiter des documents complexes et d’automatiser les opérations administratives.',
    deliverables: [
      '24/7 Autonomous Omnichannel AI Customer Agents (WhatsApp, Web, Zendesk)',
      'Intelligent Invoice, Receipt & Contract Parsing (OCR + LLM Extraction)',
      'Automated Workflow Pipelines (Stripe, HubSpot, PostgreSQL, Slack sync)',
      'Human-in-the-Loop Escalation & Auditing Dashboard',
    ],
    deliverablesFr: [
      'Agents de support client IA omnicanaux 24/7 (WhatsApp, Web, Zendesk)',
      'Extraction intelligente de factures, reçus et contrats (OCR + LLM)',
      'Pipelines automatisés (synchronisation Stripe, HubSpot, PostgreSQL, Slack)',
      'Tableau de bord de supervision et d’escalade humaine',
    ],
    technologies: ['Gemini 2.5 Flash', 'LangChain', 'Python FastEngine', 'Vector DBs', 'Node.js', 'Zapier/Make APIs'],
    highlightMetric: {
      value: '74%',
      label: 'Average Support Ticket Deflection',
      labelFr: 'Dépassement moyen des tickets support',
    },
    image: SHOWCASE_AI_IMAGE,
  },
  {
    id: 'websites',
    title: 'High-Performance Web Platforms',
    titleFr: 'Plateformes Web Haute Performance',
    tagline: 'Conversion-Driven Websites & Scalable Web Applications',
    taglineFr: 'Sites Web à Forte Conversion & Applications Web Évolutives',
    description:
      'Ultra-fast, SEO-optimized web architectures engineered for high conversion rates. From headless e-commerce and marketing storefronts to secure multi-tenant SaaS customer portals.',
    descriptionFr:
      'Architectures web ultra-rapides et optimisées pour le référencement, conçues pour maximiser les conversions. Des boutiques e-commerce headless aux portails SaaS sécurisés.',
    deliverables: [
      'Next.js & React Full-Stack Web Applications with Sub-Second Page Loads',
      'Headless E-commerce with Custom Checkout & Global Payment Gateways',
      'Interactive Customer Portals & Client Dashboards',
      'WCAG AA Accessibility, Technical SEO & Analytics Infrastructure',
    ],
    deliverablesFr: [
      'Applications Next.js & React avec temps de chargement inférieur à la seconde',
      'E-commerce headless avec paiement sur-mesure et devises multiples',
      'Espaces clients interactifs et tableaux de bord utilisateurs',
      'Conformité accessibilité WCAG AA, SEO technique et infrastructure analytique',
    ],
    technologies: ['React 19', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Node.js', 'PostgreSQL'],
    highlightMetric: {
      value: '99/100',
      label: 'Lighthouse Performance Score Baseline',
      labelFr: 'Score de performance Lighthouse garanti',
    },
    image: SHOWCASE_WEB_IMAGE,
  },
  {
    id: 'mobile',
    title: 'Mobile Applications',
    titleFr: 'Applications Mobiles',
    tagline: 'Native iOS & Android Experiences with Real-Time Sync',
    taglineFr: 'Expériences Natives iOS & Android avec Synchro Temps Réel',
    description:
      'Fluid, battery-efficient mobile applications built with native performance or high-velocity cross-platform frameworks. Featuring offline storage, biometric security, and push notification automation.',
    descriptionFr:
      'Applications mobiles fluides et économes en batterie, conçues en natif ou en multiplateforme haute vélocité. Intègrent stockage hors-ligne, biométrie et notifications push.',
    deliverables: [
      'Cross-Platform iOS & Android Apps (Flutter / React Native)',
      'Offline-First Local Database Sync with Background Refresh',
      'In-App Subscriptions, Apple Pay & Google Wallet Integration',
      'Automated App Store & Google Play Deployment Pipelines (CI/CD)',
    ],
    deliverablesFr: [
      'Applications iOS & Android multiplateformes (Flutter / React Native)',
      'Synchronisation hors-ligne avec actualisation en arrière-plan',
      'Abonnements intégrés, Apple Pay et Google Wallet',
      'Déploiement automatisé sur App Store et Google Play (CI/CD)',
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL'],
    highlightMetric: {
      value: '60 FPS',
      label: 'Zero-Jank Native UI Rendering',
      labelFr: 'Rendu UI fluide à 60 images par seconde',
    },
    image: SHOWCASE_LOGICIEL_IMAGE,
  },
  {
    id: 'logiciel',
    title: 'Custom Logiciel & Enterprise Software',
    titleFr: 'Logiciels Métier & Systèmes d’Entreprise',
    tagline: 'Tailor-Made Desktop, ERP & Internal Operational Suites',
    taglineFr: 'Suites Logicielles Sur-Mesure, ERP & Outils Internes',
    description:
      'Bespoke desktop and internal software systems designed precisely around your company’s operational workflows. Say goodbye to fragmented spreadsheets and rigid off-the-shelf software.',
    descriptionFr:
      'Logiciels de bureau et outils internes conçus sur-mesure pour vos processus métier réels. Éliminez les tableurs dispersés et les solutions génériques rigides.',
    deliverables: [
      'Desktop & Local Network Management Software (Electron / Tauri / Rust)',
      'Custom ERP, Warehouse & Inventory Tracking Logiciel',
      'Role-Based Operational Access Control (RBAC) & Audit Logging',
      'Legacy System API Bridges & High-Volume Data Pipelines',
    ],
    deliverablesFr: [
      'Logiciels de bureau et réseau local (Electron / Tauri / Rust)',
      'ERP sur-mesure, gestion de stock et logistique',
      'Contrôle d’accès par rôle (RBAC) et traçabilité des opérations',
      'Passerelles API pour systèmes existants et pipelines de données',
    ],
    technologies: ['Electron', 'Tauri', 'Rust', 'TypeScript', 'PostgreSQL', 'Docker', 'Redis'],
    highlightMetric: {
      value: '-65%',
      label: 'Operational Processing Time for Staff',
      labelFr: 'Temps de traitement opérationnel réduit',
    },
    image: SHOWCASE_LOGICIEL_IMAGE,
  },
];

export const INITIAL_PROJECTS: PortfolioProject[] = [
  {
    id: 'synapse-support-ai',
    title: 'AuraOps AI - Autonomous Customer Support Suite',
    category: 'ai-automation',
    summary: 'Autonomous AI resolution engine handling 12,000+ monthly retail inquiries across WhatsApp, email, and live chat.',
    fullDescription:
      'Designed and deployed an enterprise multi-agent customer service ecosystem. Features an intent routing agent, an order fulfillment verification sub-agent connected to Shopify/Stripe, and automated refund processing under $50 with real-time fraud scoring.',
    client: 'Velox Retail Group',
    tags: ['AI Customer Support', 'LLM Agents', 'Shopify API', 'WhatsApp API', 'Automated Refund Engine'],
    metrics: [
      { label: 'Deflection Rate', value: '76.4%' },
      { label: 'First Response Time', value: '< 4 seconds' },
      { label: 'CSAT Rating', value: '4.85 / 5.0' },
    ],
    image: SHOWCASE_AI_IMAGE,
    githubUrl: 'https://github.com/example/auraops-ai-support',
    liveDemoUrl: '#demo',
    stars: 342,
    language: 'Python',
    source: 'preset',
    featured: true,
  },
  {
    id: 'apex-logistics-logiciel',
    title: 'Kinetix Cargo ERP - Desktop Logiciel & Fleet Suite',
    category: 'logiciel',
    summary: 'Custom desktop and cloud operations software managing 240+ freight vehicles and automated dispatch scheduling.',
    fullDescription:
      'Engineered a tailor-made ERP replacing four disjointed legacy tools. Supports offline sync in remote warehouse environments, automated customs document generation, driver route assignment, and real-time fuel telemetry.',
    client: 'TransEuro Logistics',
    tags: ['Desktop Logiciel', 'Tauri / Rust', 'PostgreSQL', 'Fleet Tracking', 'Automated Invoicing'],
    metrics: [
      { label: 'Dispatch Overhead', value: '-62% manual time' },
      { label: 'Billing Cycle', value: '18 min vs 3 days' },
      { label: 'Active Drivers', value: '450+ Daily' },
    ],
    image: SHOWCASE_LOGICIEL_IMAGE,
    githubUrl: 'https://github.com/example/kinetix-cargo-erp',
    liveDemoUrl: '#demo',
    stars: 189,
    language: 'TypeScript & Rust',
    source: 'preset',
    featured: true,
  },
  {
    id: 'lumina-saas-web',
    title: 'Lumina Commerce - High-Conversion Headless Storefront',
    category: 'websites',
    summary: 'Ultra-fast headless web platform delivering 120ms average server response and a 42% lift in mobile checkout conversion.',
    fullDescription:
      'Developed a modern web application with Edge rendering, real-time inventory counter, multi-currency localization across 14 European markets, and integrated Algolia instant search.',
    client: 'Lumina Design Paris',
    tags: ['Next.js 15', 'Headless Commerce', 'Tailwind CSS', 'Stripe Connect', 'Edge CDN'],
    metrics: [
      { label: 'Conversion Lift', value: '+42.8%' },
      { label: 'Lighthouse Score', value: '99 Performance' },
      { label: 'Monthly GMV', value: '€1.8M+' },
    ],
    image: SHOWCASE_WEB_IMAGE,
    githubUrl: 'https://github.com/example/lumina-commerce-web',
    liveDemoUrl: '#demo',
    stars: 520,
    language: 'TypeScript',
    source: 'preset',
    featured: true,
  },
  {
    id: 'pulse-fit-mobile',
    title: 'Vigor Pulse - Biometric Health & Coaching Mobile App',
    category: 'mobile',
    summary: 'Cross-platform mobile application combining Apple HealthKit telemetry with automated personalized workout coaching.',
    fullDescription:
      'Built with React Native and native Swift bridges. Includes offline audio workout guidance, Bluetooth heart-rate monitor pairing, and automated push notifications based on sleep recovery score.',
    client: 'Vigor Health Technologies',
    tags: ['React Native', 'HealthKit / Google Fit', 'Offline SQLite', 'WebSockets', 'In-App Purchases'],
    metrics: [
      { label: 'App Store Rating', value: '4.9 (1.8k reviews)' },
      { label: 'Active Daily Users', value: '48,000+' },
      { label: 'Crash Rate', value: '0.01%' },
    ],
    image: SHOWCASE_LOGICIEL_IMAGE,
    githubUrl: 'https://github.com/example/vigor-pulse-mobile',
    liveDemoUrl: '#demo',
    stars: 275,
    language: 'TypeScript / Swift',
    source: 'preset',
  },
  {
    id: 'docu-flow-internal-ai',
    title: 'DocuSync AI - Automated Financial Document Pipeline',
    category: 'ai-automation',
    summary: 'Internal business automation parsing 5,000+ vendor invoices and receipts monthly directly into Sage and QuickBooks.',
    fullDescription:
      'End-to-end operational pipeline triggered automatically upon receiving supplier PDFs. Extracts line-item data, verifies IBAN and tax numbers against government registries, detects anomalies, and drafts payment orders.',
    client: 'Apex Industrial Holdings',
    tags: ['Document AI', 'OCR & LLM', 'QuickBooks API', 'Webhook Pipeline', 'Anomaly Detection'],
    metrics: [
      { label: 'Processing Time', value: '1.2s per invoice' },
      { label: 'Extraction Accuracy', value: '99.4%' },
      { label: 'Human Review Needed', value: '< 3%' },
    ],
    image: SHOWCASE_AI_IMAGE,
    githubUrl: 'https://github.com/example/docusync-ai-pipeline',
    liveDemoUrl: '#demo',
    stars: 410,
    language: 'Python',
    source: 'preset',
  },
];
