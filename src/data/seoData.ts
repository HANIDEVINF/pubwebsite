import { Language } from '../types';

export interface RouteSEOData {
  title: Record<Language, string>;
  description: Record<Language, string>;
  keywords: Record<Language, string[]>;
  ogType?: 'website' | 'article' | 'profile';
  hash?: string;
  structuredData: (baseUrl: string, lang: Language) => Record<string, any>;
}

export const SEO_ROUTES: Record<string, RouteSEOData> = {
  home: {
    title: {
      en: 'GHENA SYSTEMS | Enterprise Web, Apps & AI Automation',
      fr: 'GHENA SYSTEMS | Web, Applications & Automatisation IA',
      ar: 'غنى للأنظمة | تطوير البرمجيات وتطبيقات الذكاء الاصطناعي',
    },
    description: {
      en: 'Engineering high-performance enterprise websites, native mobile apps, ERP logiciel, and production-ready autonomous AI automation workflows.',
      fr: "Conception de sites web d'entreprise, applications mobiles, progiciels ERP et flux d'automatisation IA autonomes à forte valeur ajoutée.",
      ar: 'تطوير مواقع الويب المتطورة وتطبيقات الجوال وحلول المؤسسات المتكاملة مع أنظمة الذكاء الاصطناعي والأتمتة لزيادة الإنتاجية وخفض التكاليف.',
    },
    keywords: {
      en: [
        'Enterprise Software Development',
        'Autonomous AI Agents',
        'Custom ERP Logiciel',
        'Full-Stack Web Engineering',
        'Mobile App Development',
        'Tadjmeel Clinica',
      ],
      fr: [
        "Développement Logiciel d'Entreprise",
        'Agents IA Autonomes',
        'Progiciel ERP Sur-Mesure',
        'Ingénierie Web Full-Stack',
        'Applications Mobiles',
        'Tadjmeel Clinica',
      ],
      ar: [
        'تطوير برمجيات الشركات',
        'أنظمة الذكاء الاصطناعي الذاتية',
        'برامج ERP مخصصة',
        'تطوير مواقع الويب الاحترافية',
        'برمجة تطبيقات الجوال',
        'نظام تجميل للعيادات',
      ],
    },
    structuredData: (baseUrl, lang) => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          '@id': `${baseUrl}#organization`,
          name: 'GHENA SYSTEMS',
          legalName: 'Ghena Software & AI Systems Ltd.',
          url: baseUrl,
          description:
            lang === 'ar'
              ? 'تطوير مواقع الويب وتطبيقات الجوال والبرمجيات المؤسسية مع أنظمة الذكاء الاصطناعي.'
              : lang === 'fr'
              ? "Ingénierie logicielle d'entreprise, applications mobiles et automatisations IA autonomes."
              : 'High-performance websites, native mobile applications, enterprise ERP logiciel, and autonomous AI automation systems.',
          priceRange: '$$$$',
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'DZ',
          },
          sameAs: [
            'https://github.com/chatwoot/chatwoot',
            'https://github.com/livekit/agents',
          ],
        },
        {
          '@type': 'WebSite',
          '@id': `${baseUrl}#website`,
          url: baseUrl,
          name: 'GHENA SYSTEMS',
          inLanguage: lang,
        },
      ],
    }),
  },

  portfolio: {
    hash: '#portfolio',
    title: {
      en: 'Client Systems Portfolio | GHENA Enterprise Logiciel',
      fr: 'Portfolio Projets & Logiciels | GHENA SYSTEMS France',
      ar: 'سجل مشاريع العملاء والبرمجيات | غنى للأنظمة المؤسسية',
    },
    description: {
      en: 'Explore verified enterprise case studies: Tadjmeel Clinica, DZD ERP Suite, and luxury e-commerce platforms engineered for rapid scale.',
      fr: "Découvrez nos réalisations d'entreprise : Tadjmeel Clinica, DZD ERP et plateformes e-commerce à haute résilience conçues pour la croissance.",
      ar: 'استعرض مشاريعنا المعتمدة: نظام تجميل للعيادات، ومنظومة ERP المتكاملة، ومتاجر التجارة الإلكترونية عالية الأداء مع نتائج تشغيلية موثقة.',
    },
    keywords: {
      en: ['Tadjmeel Clinica EHR', 'DZD Enterprise ERP', 'Allure Homme E-Commerce', 'Production Case Studies', 'Full-Stack Portfolio'],
      fr: ['Tadjmeel Clinica Santé', 'Suite ERP DZD', 'Boutique Allure Homme', 'Études de Cas Production', 'Portfolio Logiciel'],
      ar: ['نظام تجميل الطبي', 'برنامج ERP بالدينار الجزائري', 'متجر أللور هوم', 'دراسات حالة للمشاريع', 'معرض أعمال البرمجيات'],
    },
    structuredData: (baseUrl, lang) => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: lang === 'ar' ? 'سجل مشاريع العملاء' : lang === 'fr' ? 'Portfolio Logiciels Clients' : 'Client Systems Portfolio',
      url: `${baseUrl}#portfolio`,
      description: 'Verified production deliverables including aesthetic medical clinic software and enterprise inventory ERP systems.',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [
          {
            '@type': 'SoftwareApplication',
            position: 1,
            name: 'Tadjmeel Clinica EHR',
            applicationCategory: 'HealthApplication',
            operatingSystem: 'Windows, macOS, Web',
            description: 'Medical clinic management suite with WhatsApp automated patient scheduling and electronic health records.',
          },
          {
            '@type': 'SoftwareApplication',
            position: 2,
            name: 'Enterprise DZD ERP Suite',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Cross-platform Desktop & Cloud',
            description: 'Algérie Dinar multi-warehouse inventory, fiscal billing, and automated barcode scanning system.',
          },
          {
            '@type': 'WebApplication',
            position: 3,
            name: 'Allure Homme Men’s Apparel',
            applicationCategory: 'ShoppingApplication',
            operatingSystem: 'All Modern Browsers',
            description: 'Luxury high-conversion menswear e-commerce platform with automated 58-Wilaya delivery tracking.',
          },
        ],
      },
    }),
  },

  capabilities: {
    hash: '#capabilities',
    title: {
      en: 'Engineering Capabilities | GHENA Web, Mobile & Cloud',
      fr: 'Piliers & Capacités Techniques | GHENA SYSTEMS',
      ar: 'القدرات الهندسية والتقنية | غنى لتطوير النظم السحابية',
    },
    description: {
      en: 'Scalable cloud architectures, zero-latency microservices, native mobile frameworks, and hardened security for mission-critical software.',
      fr: 'Architectures cloud évolutives, microservices haute vélocité, développement mobile natif et cybersécurité pour vos logiciels critiques.',
      ar: 'بنى سحابية قابلة للتوسع، وتطوير تطبيقات الجوال والويب عالية الأداء مع تدابير أمنية مشددة لحماية العمليات الحيوية للشركات الكبرى.',
    },
    keywords: {
      en: ['Cloud Architecture', 'React Vite SPA', 'Node.js Microservices', 'Native iOS Android', 'PostgreSQL Optimization', 'REST gRPC API'],
      fr: ['Architecture Cloud', 'React Vite SPA', 'Microservices Node.js', 'Applications Mobiles Natives', 'Optimisation PostgreSQL'],
      ar: ['الهندسة السحابية', 'تطوير تطبيقات الويب السريعة', 'برمجة خوادم Node.js', 'تطبيقات الجوال الهجينة والأصلية', 'قواعد بيانات PostgreSQL'],
    },
    structuredData: (baseUrl, lang) => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: lang === 'ar' ? 'خدمات الهندسة البرمجية للمؤسسات' : lang === 'fr' ? "Ingénierie Logicielle d'Entreprise" : 'Enterprise Software Engineering Capabilities',
      provider: {
        '@type': 'ProfessionalService',
        name: 'GHENA SYSTEMS',
      },
      url: `${baseUrl}#capabilities`,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Core Engineering Pillars',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'High-Performance Web Platforms & Portals',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Enterprise Logiciel & Multi-Role ERP Systems',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Native iOS & Android Mobile Storefronts',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Autonomous AI Automations & Voice Telephony',
            },
          },
        ],
      },
    }),
  },

  'systems-health': {
    hash: '#systems-health',
    title: {
      en: 'Live Systems Health & Latency Telemetry | GHENA Cloud',
      fr: 'Télémétrie & Santé des Systèmes en Direct | GHENA',
      ar: 'مراقبة أداء الأنظمة وقياس زمن الاستجابة | غنى تكنولوجي',
    },
    description: {
      en: 'Monitor real-time operational uptime, API latency, cluster status, and autonomous message queue throughput across enterprise clusters.',
      fr: 'Surveillez en direct la disponibilité opérationnelle, la latence des API et le débit des files de traitement de vos infrastructures cloud.',
      ar: 'لوحة قياس فورية لجاهزية الخوادم وزمن استجابة واجهات البرمجة ومعدل معالجة البيانات لأنظمة الشركات على مدار الساعة بموثوقية فائقة.',
    },
    keywords: {
      en: ['Live Systems Health', 'API Latency Telemetry', 'Uptime Monitoring', 'LiveKit WebRTC Status', 'Message Queue Throughput'],
      fr: ['Santé Systèmes Temps Réel', 'Télémétrie Latence API', 'Disponibilité Serveurs', 'Statut LiveKit WebRTC'],
      ar: ['حالة الخوادم المباشرة', 'قياس سرعة استجابة الـ API', 'مراقبة استقرار النظام', 'معدل معالجة الطلبات'],
    },
    structuredData: (baseUrl, lang) => ({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'GHENA Live Systems Health Telemetry',
      url: `${baseUrl}#systems-health`,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'All',
      description: 'Real-time telemetry pulse dashboard measuring API response times, node health, and queue latency.',
    }),
  },

  'ai-systems': {
    hash: '#ai-systems',
    title: {
      en: 'Autonomous AI Workflows & Voice Calling | GHENA AI',
      fr: 'Agents IA Autonomes & Voix Temps Réel | GHENA IA',
      ar: 'أنظمة الذكاء الاصطناعي والمكالمات الصوتية | غنى للذكاء',
    },
    description: {
      en: 'Deploy production AI agents, WhatsApp dispatchers, and sub-500ms voice bots orchestrating customer operations with zero human bottleneck.',
      fr: "Déployez des agents IA de production, bots WhatsApp et serveurs vocaux ultra-rapides pour orchestrer vos opérations sans goulot d'étranglement.",
      ar: 'حلول أتمتة متقدمة تشمل مساعدين أذكياء للرد الآلي، وروبوتات واتساب، ومكالمات صوتية تفاعلية فائقة السرعة ترفع كفاءة خدمة العملاء.',
    },
    keywords: {
      en: ['Conversational Voice AI', 'LiveKit WebRTC', 'Chatwoot Inbox Integration', 'Evolution API WhatsApp', 'Autonomous Workflow Engine'],
      fr: ['Téléphonie IA Vocale', 'LiveKit WebRTC Temps Réel', 'Intégration WhatsApp Evolution API', 'Boîte Omnicanale Chatwoot'],
      ar: ['المكالمات الصوتية بالذكاء الاصطناعي', 'بوتات محادثة واتساب للأعمال', 'أتمتة خدمة العملاء', 'منظومة الدردشة الموحدة'],
    },
    structuredData: (baseUrl, lang) => ({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'GHENA Autonomous Voice & Messaging AI Engine',
      url: `${baseUrl}#ai-systems`,
      applicationCategory: 'CommunicationApplication',
      operatingSystem: 'Docker / Linux Container',
      description: 'Enterprise open-source automation engine connecting LiveKit WebRTC, Evolution API WhatsApp, and Chatwoot inbox.',
    }),
  },

  'roi-calculator': {
    hash: '#roi-calculator',
    title: {
      en: 'Enterprise Automation ROI & Pricing Model | GHENA',
      fr: 'Calculateur de Rentabilité & Devis Logiciel | GHENA',
      ar: 'حاسبة العائد الاستثماري وتقدير التكلفة | غنى للأنظمة',
    },
    description: {
      en: 'Calculate your annual cost reduction, headcount efficiency gains, and timeline estimates with our transparent automation model.',
      fr: 'Calculez vos économies annuelles, vos gains de productivité et obtenez une estimation de budget instantanée pour votre projet digital.',
      ar: 'احسب وفورات التكلفة السنوية ومكاسب الإنتاجية الناتجة عن أتمتة العمليات واحصل على تقدير فوري وشفاف لتكلفة تنفيذ مشروعك البرمجي.',
    },
    keywords: {
      en: ['Automation ROI Calculator', 'Enterprise Cost Reduction', 'Software Investment Model', 'Operational Efficiency'],
      fr: ['Calculateur ROI Automatisation', 'Économies Charges Salariales', 'Rentabilité Logiciel'],
      ar: ['حاسبة عائد الاستثمار في الأتمتة', 'خفض تكاليف التشغيل', 'نموذج تكلفة البرمجيات', 'زيادة إنتاجية الموظفين'],
    },
    structuredData: (baseUrl, lang) => ({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'GHENA Enterprise Automation ROI Calculator',
      url: `${baseUrl}#roi-calculator`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All Modern Browsers',
      description: 'Interactive financial modeling tool to estimate payroll savings and operational ROI from software automation.',
    }),
  },

  estimator: {
    hash: '#estimator',
    title: {
      en: 'Instant Project Scope & Budget Estimator | GHENA',
      fr: 'Estimateur de Budget & Cadrage de Projet | GHENA',
      ar: 'أداة تقدير تكلفة ونطاق المشروع الفوري | غنى للأنظمة',
    },
    description: {
      en: 'Generate an instant, itemized commercial estimate for custom web platforms, mobile apps, ERP systems, and AI automation workflows.',
      fr: 'Obtenez une estimation budgétaire détaillée pour vos plateformes web, applications mobiles, logiciels ERP et automatisations IA.',
      ar: 'احصل على تقدير فوري ومفصل لتكاليف وجداول تطوير منصات الويب وتطبيقات الجوال وأنظمة ERP والأتمتة الذكية لشركتك بشفافية كاملة.',
    },
    keywords: {
      en: ['Project Cost Estimator', 'Software Pricing Quote', 'Instant Web App Budget', 'Enterprise Scope Calculator'],
      fr: ['Devis Logiciel Instantané', 'Estimation Budget Application', 'Tarification Progiciel Sur-Mesure'],
      ar: ['حاسبة تكلفة البرمجة', 'تسعير مواقع الويب وتطبيقات الجوال', 'تقدير ميزانية نظام ERP'],
    },
    structuredData: (baseUrl, lang) => ({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'GHENA Instant Project Scope & Budget Estimator',
      url: `${baseUrl}#estimator`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: 'Interactive scoping tool providing instantaneous architectural quotes and milestone projections.',
    }),
  },

  consultation: {
    hash: '#consultation',
    title: {
      en: 'Book Enterprise Architecture Discovery | GHENA SYSTEMS',
      fr: "Réserver un Audit d'Architecture | GHENA SYSTEMS",
      ar: 'حجز جلسة استشارية فنية للمشروع | غنى لهندسة البرمجيات',
    },
    description: {
      en: 'Schedule a 30-minute private technical consultation with our principal software architects to scope your roadmap and delivery blueprint.',
      fr: 'Planifiez un entretien technique de 30 minutes avec nos architectes logiciels pour cadrer votre feuille de route et accélérer vos livraisons.',
      ar: 'احجز جلسة استشارية تقنية مدتها 30 دقيقة مع كبار مهندسي البرمجيات لمراجعة متطلبات مشروعك ووضع خطة هندسية دقيقة لتنفيذه بنجاح.',
    },
    keywords: {
      en: ['Architecture Discovery Call', 'Software Engineering Consultation', 'Enterprise Roadmap Planning', 'Technical Advisory'],
      fr: ['Audit Technique Logiciel', 'Consultation Architecte Informatique', 'Cadrage Feuille de Route'],
      ar: ['جلسة استشارة برمجية', 'تخطيط البنية الهندسية للمشاريع', 'مراجعة المتطلبات الفنية للمؤسسات'],
    },
    structuredData: (baseUrl, lang) => ({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'GHENA Systems Architecture Consultation',
      url: `${baseUrl}#consultation`,
      description: 'Direct booking schedule for principal software architecture discovery sessions.',
      mainEntity: {
        '@type': 'Service',
        name: 'Technical Architecture Discovery',
        provider: {
          '@type': 'ProfessionalService',
          name: 'GHENA SYSTEMS',
        },
      },
    }),
  },

  faq: {
    hash: '#faq',
    title: {
      en: 'Enterprise AI & Architecture FAQ | GHENA Knowledge',
      fr: 'FAQ Architecture IA & Sécurité Données | GHENA',
      ar: 'الأسئلة الشائعة حول الذكاء والأمان | غنى للأنظمة',
    },
    description: {
      en: 'Clear answers to critical questions on enterprise AI security, proprietary data isolation, legacy ERP integrations, and operational SLAs.',
      fr: "Réponses précises sur la protection des données d'entreprise, l'intégration ERP existant, la latence vocale et les garanties de service.",
      ar: 'إجابات شاملة حول أمان البيانات وعزل السجلات الحساسة، والتكامل المباشر مع أنظمة ERP القائمة، وضمانات استمرارية التشغيل للشركات.',
    },
    keywords: {
      en: ['Enterprise AI FAQ', 'Data Security Compliance', 'ERP Integration FAQs', 'Sub-500ms Voice Telephony', 'Service Level Agreements'],
      fr: ['FAQ Intelligence Artificielle', 'Sécurité Données Entreprise', 'Intégration ERP Questions', 'Garantie Temps de Réponse'],
      ar: ['الأسئلة الشائعة للذكاء الاصطناعي', 'أمان وخصوصية البيانات', 'التكامل مع قواعد البيانات', 'مستوى الخدمة والضمان'],
    },
    structuredData: (baseUrl, lang) => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      name: lang === 'ar' ? 'الأسئلة الشائعة حول أنظمة غنى' : lang === 'fr' ? 'FAQ Systèmes & Architecture GHENA' : 'GHENA Systems Enterprise Architecture FAQ',
      url: `${baseUrl}#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name:
            lang === 'ar'
              ? 'كيف تحمون البيانات الحساسة للمؤسسة وسجلات المرضى والبيانات المالية؟'
              : lang === 'fr'
              ? 'Comment protégez-vous nos données sensibles, patientèle et informations financières ?'
              : 'How do you safeguard proprietary business, patient, and financial data?',
          acceptedAnswer: {
            '@type': 'Answer',
            text:
              lang === 'ar'
                ? 'نقوم بهندسة بيئات سحابية معزولة ومخصصة لكل مؤسسة مع سياسة صارمة لعدم استخدام البيانات في التدريب وتشفير كامل TLS 1.3 و AES-256.'
                : lang === 'fr'
                ? 'Nous déployons des environnements cloud dédiés et isolés avec politique de rétention zéro et chiffrement TLS 1.3 / AES-256.'
                : 'We architect isolated, enterprise-grade cloud environments with zero data retention policies and end-to-end TLS 1.3 / AES-256 encryption.',
          },
        },
        {
          '@type': 'Question',
          name:
            lang === 'ar'
              ? 'هل يمكن لأنظمة الأتمتة الاتصال مباشرة بنظام الـ ERP وواتساب الحالي لدينا؟'
              : lang === 'fr'
              ? 'Vos flux automatisés peuvent-ils s’interfacer avec notre ERP existant et WhatsApp ?'
              : 'Can the automation workflows integrate directly with our legacy ERP and WhatsApp?',
          acceptedAnswer: {
            '@type': 'Answer',
            text:
              lang === 'ar'
                ? 'نعم، نبني جسور برمجية متطورة عبر واجهات REST و gRPC ومستمعات Webhooks ترتبط مباشرة بقواعد بياناتكم وأنظمتكم الحالية.'
                : lang === 'fr'
                ? 'Absolument. Nous concevons des passerelles API REST/gRPC et des files asynchrones connectées directement à votre écosystème existant.'
                : 'Yes, we construct production-ready REST/gRPC API bridges and webhook worker queues connecting directly to your existing software.',
          },
        },
      ],
    }),
  },

  'github-sync': {
    hash: '#github-sync',
    title: {
      en: 'Open Source GitHub Sync Studio | HANIDEVINF & GHENA',
      fr: 'Studio Synchronisation GitHub | HANIDEVINF & GHENA',
      ar: 'استوديو مزامنة مستودعات جيت هب | غنى والأنظمة المفتوحة',
    },
    description: {
      en: 'Inspect, synchronize, and deploy production-grade open source engines for clinic management, omnichannel voice AI, and logistics automation.',
      fr: 'Inspectez et déployez nos moteurs open-source de gestion de cliniques, téléphonie IA omnicanale et automatisation logistique e-commerce.',
      ar: 'مزامنة واستعراض كود المصدر لمحركات أتمتة العيادات والمتاجر الإلكترونية وخوادم المكالمات الصوتية الذكية المفتوحة المصدر للمطورين.',
    },
    keywords: {
      en: ['HANIDEVINF GitHub Repos', 'Open Source Workflows', 'LiveKit Agents Docker', 'Evolution API Deployment', 'Chatwoot Integration'],
      fr: ['Dépôts GitHub HANIDEVINF', 'Moteurs Open Source', 'Déploiement Docker LiveKit', 'Intégration Chatwoot'],
      ar: ['مستودعات جيت هب المفتوحة', 'محركات أتمتة جاهزة للنشر', 'تطوير الخوادم بالحاويات', 'أنظمة الاتصال التفاعلية'],
    },
    structuredData: (baseUrl, lang) => ({
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: 'HANIDEVINF Open Source Enterprise Automation Suite',
      url: `${baseUrl}#github-sync`,
      codeRepository: 'https://github.com/chatwoot/chatwoot',
      programmingLanguage: 'TypeScript, Python, Docker',
      author: {
        '@type': 'Organization',
        name: 'GHENA SYSTEMS / HANIDEVINF',
      },
    }),
  },
};

export function getRouteSEO(routeKey: string, lang: Language, baseUrl?: string) {
  const resolvedBaseUrl =
    baseUrl ||
    (typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://ais-dev-gq3kshrvi6a6k3lm3qa6we-909472834222.europe-west2.run.app');

  const config = SEO_ROUTES[routeKey] || SEO_ROUTES.home;

  const title = config.title[lang] || config.title.en;
  const description = config.description[lang] || config.description.en;
  const keywords = config.keywords[lang] || config.keywords.en;
  const canonicalUrl = config.hash ? `${resolvedBaseUrl}${config.hash}` : resolvedBaseUrl;
  const structuredData = config.structuredData(resolvedBaseUrl, lang);

  return {
    title,
    description,
    keywords,
    canonicalUrl,
    locale: lang,
    structuredData,
  };
}
