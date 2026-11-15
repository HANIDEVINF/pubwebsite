// Open-source foundations showcased by the agency.
// These entries describe upstream projects, not software authored from scratch by the agency.
// Keep upstream attribution and licence notices when using or redistributing the software.

export interface AISystem {
  id: string;
  name: string;
  type: string;
  stack: string;
  summary: string;
  flow: string[];
  sourceName: string;
  sourceUrl: string;
  publicRepoUrl?: string;
  license: string;
  group: 'automation' | 'agents';
  licenseNote: string;
  fit?: 'cover' | 'contain';
  image?: string;
  video?: string;
}

export const AI_SYSTEMS: AISystem[] = [
  {
    id: 'business-automation',
    image: 'media/systems/n8n.webp',
    fit: 'cover',
    group: 'automation',
    name: 'Business Automation',
    type: 'Workflow automation',
    stack: 'Node.js / TypeScript',
    summary: 'n8n provides a visual workflow editor for connecting business applications, APIs, data sources and AI-enabled automation.',
    flow: ['Trigger', 'Connect', 'Transform', 'Automate', 'Monitor'],
    sourceName: 'n8n',
    sourceUrl: 'https://github.com/n8n-io/n8n',
    license: 'Sustainable Use License + Enterprise License',
    licenseNote: 'Fair-code, not OSI open source. Enterprise files and commercial use cases have additional restrictions. We must not publish this imported source snapshot as-is; client-facing workflow editing or hosted n8n services may require a commercial licence.',
  },
  {
    id: 'agent-platform',
    image: 'media/systems/dify.webp',
    fit: 'cover',
    group: 'agents',
    name: 'Agent Platform',
    type: 'LLM application platform',
    stack: 'Python / TypeScript',
    summary: 'Dify helps build LLM applications with visual workflows, agents, retrieval-augmented generation and model integrations.',
    flow: ['Prompt', 'Retrieve', 'Use tools', 'Generate', 'Evaluate'],
    sourceName: 'Dify',
    publicRepoUrl: 'https://github.com/HANIDEVINF/ai-agent-platform',
    sourceUrl: 'https://github.com/langgenius/dify',
    license: 'Modified Apache 2.0',
    licenseNote: 'Additional terms apply: multi-tenant workspaces require written commercial authorisation, and Dify frontend branding and copyright notices must be retained unless separately licensed.',
  },
  {
    id: 'call-center',
    image: 'media/systems/livekit.webp',
    group: 'agents',
    name: 'Call Center AI',
    type: 'Realtime voice agents',
    stack: 'Python',
    summary: 'LiveKit Agents is a framework for building realtime, programmable voice and multimodal agents that can connect to users and telephony.',
    flow: ['Incoming call', 'Listen', 'Understand', 'Respond', 'Escalate'],
    sourceName: 'LiveKit Agents',
    publicRepoUrl: 'https://github.com/HANIDEVINF/ai-call-center',
    sourceUrl: 'https://github.com/livekit/agents',
    license: 'Apache 2.0',
    licenseNote: 'The framework is Apache-2.0; LiveKit turn-detection models are distributed under a separate model licence.',
  },
  {
    id: 'ecommerce-agent',
    group: 'automation',
    name: 'E-commerce Platform',
    type: 'Commerce infrastructure',
    stack: 'TypeScript',
    summary: 'Medusa provides commerce modules and APIs for products, carts, orders and custom storefronts for B2B and direct-to-consumer commerce.',
    flow: ['Catalog', 'Cart', 'Checkout', 'Order', 'Fulfilment'],
    sourceName: 'Medusa',
    sourceUrl: 'https://github.com/medusajs/medusa',
    license: 'MIT core + commercial Enterprise materials',
    licenseNote: 'The core is MIT, but the repository contains identified Enterprise Edition materials that require a separate commercial agreement. The imported repository must be reviewed and cleaned before public redistribution.',
  },
  {
    id: 'crm-sales-agent',
    image: 'media/systems/twenty.webp',
    fit: 'cover',
    group: 'automation',
    name: 'CRM & Sales Platform',
    type: 'CRM',
    stack: 'TypeScript',
    summary: 'Twenty is an open-source CRM platform for managing contacts, companies, opportunities and business processes, with APIs for custom applications.',
    flow: ['Capture lead', 'Organise', 'Qualify', 'Follow up', 'Report'],
    sourceName: 'Twenty',
    sourceUrl: 'https://github.com/twentyhq/twenty',
    license: 'AGPLv3 + MIT packages + commercial Enterprise files',
    licenseNote: 'The main project is AGPLv3 and includes a separate application exception; files marked @license Enterprise are commercially licensed. Review and remove restricted files or obtain the required agreement before redistribution or production use.',
  },
  {
    id: 'education-agent',
    group: 'automation',
    name: 'Education Agent',
    type: 'AI-native learning',
    stack: 'TypeScript',
    summary: 'Mentingo is a self-hosted learning management system with an AI mentor, role-play practice, assessments and learning administration.',
    flow: ['Enrol', 'Learn', 'Practise', 'Assess', 'Track'],
    sourceName: 'Mentingo',
    publicRepoUrl: 'https://github.com/HANIDEVINF/ai-education-agent',
    sourceUrl: 'https://github.com/Selleo/mentingo',
    license: 'MIT',
    licenseNote: 'MIT permits commercial use, modification and redistribution when its copyright and licence notice are retained.',
  },
  {
    id: 'document-automation',
    image: 'media/systems/paddleocr-poster.webp',
    video: 'media/systems/paddleocr.mp4',
    group: 'automation',
    name: 'Document Automation',
    type: 'OCR & document parsing',
    stack: 'Python',
    summary: 'PaddleOCR provides OCR and document-parsing tools for extracting text and structured information from images and PDFs.',
    flow: ['Upload', 'Detect', 'Recognise', 'Parse', 'Export'],
    sourceName: 'PaddleOCR',
    publicRepoUrl: 'https://github.com/HANIDEVINF/ai-document-automation',
    sourceUrl: 'https://github.com/PaddlePaddle/PaddleOCR',
    license: 'Apache 2.0',
    licenseNote: 'The source is Apache-2.0. Check any separately downloaded model weights and third-party components for their own terms.',
  },
  {
    id: 'enterprise-rag',
    group: 'agents',
    name: 'Enterprise RAG',
    type: 'Knowledge retrieval',
    stack: 'Python / TypeScript',
    summary: 'RAGFlow combines document parsing, knowledge retrieval and agent capabilities to build question-answering systems grounded in enterprise content.',
    flow: ['Documents', 'Parse', 'Index', 'Retrieve', 'Cited answer'],
    sourceName: 'RAGFlow',
    publicRepoUrl: 'https://github.com/HANIDEVINF/ai-enterprise-rag',
    sourceUrl: 'https://github.com/infiniflow/ragflow',
    license: 'Apache 2.0',
    licenseNote: 'Apache-2.0 applies to the repository source; review bundled third-party dependencies, model weights and external services separately.',
  },
  {
    id: 'appointment-agent',
    group: 'automation',
    name: 'Appointment Scheduling',
    type: 'Scheduling',
    stack: 'TypeScript',
    summary: 'Cal.diy is a self-hosted scheduling project for booking pages, availability and calendar-based appointment management.',
    flow: ['Request', 'Availability', 'Select slot', 'Confirm', 'Notify'],
    sourceName: 'Cal.diy',
    publicRepoUrl: 'https://github.com/HANIDEVINF/ai-appointment-agent',
    sourceUrl: 'https://github.com/calcom/cal.diy',
    license: 'MIT',
    licenseNote: 'The repository is MIT-licensed, but its README recommends personal, non-production use and points to Cal.com for commercial and enterprise-ready scheduling. Complete a production security review before offering it to customers.',
  },
  {
    id: 'voice-agent',
    image: 'media/systems/pipecat.webp',
    group: 'agents',
    name: 'Voice Agent',
    type: 'Realtime voice & multimodal AI',
    stack: 'Python',
    summary: 'Pipecat is a framework for building realtime conversational pipelines that combine speech, language models, text-to-speech and other media services.',
    flow: ['Audio input', 'Speech', 'Reason', 'Synthesis', 'Audio output'],
    sourceName: 'Pipecat',
    publicRepoUrl: 'https://github.com/HANIDEVINF/ai-voice-agent',
    sourceUrl: 'https://github.com/pipecat-ai/pipecat',
    license: 'BSD 2-Clause',
    licenseNote: 'Retain the copyright, conditions and disclaimer in source redistributions; reproduce them in documentation or other materials for binary redistributions.',
  },
];
