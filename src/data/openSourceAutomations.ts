import { OpenSourceEngine } from '../types';

export const OPEN_SOURCE_AUTOMATIONS: OpenSourceEngine[] = [
  {
    id: 'clinic-automation',
    title: 'Clinical Practice & Patient Journey Automation',
    titleFr: 'Automatisation de Clinique Médicale & Parcours Patient',
    subtitle: 'FHIR-Compliant Triage, Doctor Workspace Sync & Automated WhatsApp Reminders',
    subtitleFr: 'Triage Conforme FHIR, Synchro Poste Médecin & Rappels WhatsApp',
    category: 'clinic',
    primaryRepo: 'medplum/medplum',
    repoUrl: 'https://github.com/medplum/medplum',
    stars: '3.1k ⭐',
    channels: ['WhatsApp Cloud API', 'Web Portal', 'SMS Gateway', 'Tadjmeel Doctor Desktop'],
    modalities: ['Text', 'Audio / Voice Notes', 'Image OCR', 'Realtime Calls'],
    summary:
      'Engineered for aesthetic medicine centers, dental clinics, and private hospitals. Combines Medplum (FHIR EHR/EMR) with Cal.com and n8n to automate 24/7 patient triage, doctor schedule syncing, WhatsApp prescription photo analysis, and automated post-treatment care sequences.',
    summaryFr:
      'Conçu pour les cliniques esthétiques, dentaires et cabinets médicaux. Associe Medplum (dossier patient FHIR) à Cal.com et n8n pour automatiser le triage 24/7, l’agenda médecin, la lecture d’ordonnances et le suivi post-opératoire par WhatsApp.',
    ecosystem: [
      {
        name: 'Medplum Core',
        repo: 'medplum/medplum',
        role: 'FHIR-compliant medical database, patient records & clinical bots',
        stars: '3.1k',
      },
      {
        name: 'Cal.com Engine',
        repo: 'calcom/cal.com',
        role: 'Timezone-aware scheduling engine with doctor slot buffers',
        stars: '34.2k',
      },
      {
        name: 'n8n Workflow Hub',
        repo: 'n8n-io/n8n',
        role: 'Event-driven logic router (WhatsApp Webhooks -> EHR Sync)',
        stars: '62.4k',
      },
    ],
    pipelineNodes: [
      {
        step: '01',
        name: 'Patient Inbound Intake',
        nameFr: 'Réception Patient',
        description: 'Patient sends WhatsApp text, voice note, or books via Tadjmeel Clinica web portal.',
        descriptionFr: 'Le patient envoie un message WhatsApp, une note vocale ou réserve sur le portail Tadjmeel.',
        tech: 'Evolution API / Webhook',
        status: 'success',
      },
      {
        step: '02',
        name: 'Clinical Intent & Voice STT',
        nameFr: 'Triage IA & Transcription',
        description: 'Whisper STT converts voice notes to text; LLM extracts symptoms, doctor requested, and date.',
        descriptionFr: 'Whisper transcrit les audios; l’IA extrait les symptômes, le médecin demandé et la date.',
        tech: 'Whisper + Gemini Flash',
        status: 'success',
      },
      {
        step: '03',
        name: 'FHIR Medical Record Check',
        nameFr: 'Contrôle Dossier FHIR',
        description: 'Queries Medplum for existing medical record, allergies, and practitioner schedule.',
        descriptionFr: 'Interrogation de Medplum pour historique médical, allergies et agenda praticien.',
        tech: 'Medplum FHIR REST API',
        status: 'success',
      },
      {
        step: '04',
        name: 'Doctor Desktop Sync & Alert',
        nameFr: 'Synchro Bureau Médecin',
        description: 'Appointment pushes instantly to Doctor Electron Workspace; WhatsApp confirmation with clinic GPS sent.',
        descriptionFr: 'Le RDV apparaît instantanément sur le logiciel bureau du médecin; confirmation avec GPS envoyée.',
        tech: 'Tadjmeel Electron Relay',
        status: 'success',
      },
    ],
    envTemplate: `# Clinic Automation Config (.env)
MEDPLUM_BASE_URL="http://localhost:8103"
MEDPLUM_CLIENT_ID="your_medplum_client_id"
MEDPLUM_CLIENT_SECRET="your_medplum_secret"
CALCOM_API_KEY="cal_live_xxxxxxxxxxxx"
WHATSAPP_PHONE_NUMBER_ID="213555019283"
WHATSAPP_TOKEN="EAAG..."
N8N_ENCRYPTION_KEY="your_secure_hex_key"`,
    dockerCompose: `version: '3.8'
services:
  medplum-server:
    image: medplum/medplum-server:latest
    ports:
      - "8103:8103"
    environment:
      - MEDPLUM_DATABASE_URL=postgres://postgres:medplum@postgres:5432/medplum
    depends_on:
      - postgres
  postgres:
    image: postgres:16-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=medplum
      - POSTGRES_DB=medplum
    volumes:
      - medplum_data:/var/lib/postgresql/data
  n8n-orchestrator:
    image: docker.n8n.io/n8nio/n8n:latest
    ports:
      - "5678:5678"
    environment:
      - N8N_HOST=localhost
      - WEBHOOK_URL=https://clinic.ghenasystems.com/
volumes:
  medplum_data:`,
    cliCloneScript: `# Clone Clinical Automation Suite to HANIDEVINF
git clone https://github.com/medplum/medplum.git clinic-medplum-core
git clone https://github.com/calcom/cal.com.git clinic-scheduling-engine
git clone https://github.com/n8n-io/n8n.git clinic-workflow-orchestrator
# Initialize production docker compose
cd clinic-medplum-core && npm install`,
  },
  {
    id: 'ecom-automation',
    title: 'E-Commerce Operations & 58-Wilaya Logistics Automation',
    titleFr: 'Automatisation E-Commerce & Logistique 58 Wilayas',
    subtitle: 'Automated COD Orders, Yalidine/ZR Carrier Webhooks & G50 Fiscal Invoicing',
    subtitleFr: 'Commandes COD Automatisées, Webhooks Transporteurs & Liasse Fiscale G50',
    category: 'ecom',
    primaryRepo: 'medusajs/medusa',
    repoUrl: 'https://github.com/medusajs/medusa',
    stars: '28.5k ⭐',
    channels: ['E-Commerce Storefronts', 'WhatsApp Dispatch', 'Carrier ZR/Yalidine API', 'Algerian DZD ERP'],
    modalities: ['Text', 'Audio / Voice Notes', 'Image OCR', 'Realtime Calls'],
    summary:
      'Engineered for high-volume retail businesses (ALLURE HOMME, GK STORE, AURA OS). Connects headless commerce (Medusa.js) with n8n and Algerian DZD ERPs to automate WhatsApp order confirmations, warehouse packing slips, carrier label generation across all 58 wilayas, and G50 accounting entries.',
    summaryFr:
      'Conçu pour le commerce à fort volume (ALLURE HOMME, GK STORE, AURA OS). Connecte le moteur e-commerce Medusa.js à n8n et aux ERP en DZD pour automatiser les confirmations WhatsApp, les bordereaux magasinier, les étiquettes transporteurs sur 58 wilayas et la comptabilité G50.',
    ecosystem: [
      {
        name: 'Medusa Composable',
        repo: 'medusajs/medusa',
        role: 'Multi-store headless commerce engine with cart & inventory',
        stars: '28.5k',
      },
      {
        name: 'n8n Retail Flows',
        repo: 'n8n-io/n8n',
        role: 'Event broker connecting cart -> WhatsApp -> Carrier API',
        stars: '62.4k',
      },
      {
        name: 'Activepieces Node',
        repo: 'activepieces/activepieces',
        role: 'Lightweight business trigger runner for stock alerts',
        stars: '11.8k',
      },
    ],
    pipelineNodes: [
      {
        step: '01',
        name: 'Cart Checkout Event',
        nameFr: 'Validation Panier',
        description: 'Customer places COD order on ALLURE HOMME / GK STORE (Name, Wilaya, Phone, Products).',
        descriptionFr: 'Commande validée en contre remboursement (Nom, Wilaya, Téléphone, Articles).',
        tech: 'Storefront Webhook',
        status: 'success',
      },
      {
        step: '02',
        name: 'WhatsApp Bot Confirmation',
        nameFr: 'Confirmation WhatsApp',
        description: 'Autonomous bot pings customer WhatsApp in Algerian Arabic/French to confirm size & address.',
        descriptionFr: 'Le bot WhatsApp contacte le client en arabe/français pour valider la taille et l’adresse.',
        tech: 'Evolution API + LLM',
        status: 'success',
      },
      {
        step: '03',
        name: 'Carrier Shipping Label',
        nameFr: 'Bordereau Transporteur',
        description: 'Auto-dispatches tracking code to Yalidine / ZR Express API for Wilaya delivery hub.',
        descriptionFr: 'Génération automatique du code de suivi via l’API Yalidine / ZR Express vers la wilaya.',
        tech: 'Carrier REST Webhook',
        status: 'success',
      },
      {
        step: '04',
        name: 'ERP DZD & G50 Ledger Sync',
        nameFr: 'Synchro ERP & Livre G50',
        description: 'Stock decremented in Magasinier warehouse workspace; revenue logged for monthly G50 fiscal tax.',
        descriptionFr: 'Stock déduit sur le poste magasinier; écriture comptable générée pour la liasse fiscale G50.',
        tech: 'Enterprise DZD ERP Bridge',
        status: 'success',
      },
    ],
    envTemplate: `# E-Commerce Operations Automation (.env)
MEDUSA_BACKEND_URL="http://localhost:9000"
JWT_SECRET="supersecret_jwt_key_dz"
COOKIE_SECRET="supersecret_cookie_key"
YALIDINE_API_KEY="yal_key_xxxxxxxxxxxx"
YALIDINE_API_TOKEN="yal_token_xxxxxxxx"
ERP_DZD_ENDPOINT="http://localhost:4000/api/v1/stock"
ERP_DZD_TOKEN="dzd_secure_erp_token"`,
    dockerCompose: `version: '3.8'
services:
  medusa-backend:
    image: medusajs/medusa:latest
    ports:
      - "9000:9000"
    environment:
      - DATABASE_URL=postgres://postgres:ecom@postgres:5432/medusa
      - REDIS_URL=redis://redis:6379
    depends_on:
      - postgres
      - redis
  postgres:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=ecom
      - POSTGRES_DB=medusa
  redis:
    image: redis:7-alpine
  n8n-ecom-pipeline:
    image: docker.n8n.io/n8nio/n8n:latest
    ports:
      - "5679:5678"`,
    cliCloneScript: `# Clone E-Commerce Automation Stack to HANIDEVINF
git clone https://github.com/medusajs/medusa.git ecom-medusa-engine
git clone https://github.com/activepieces/activepieces.git ecom-activepieces
# Ready for multi-tenant deployment across 58 wilayas`,
  },
  {
    id: 'omnichannel-voice-ai',
    title: 'Omnichannel Multimodal AI (WhatsApp, Instagram, Audio & Voice Calls)',
    titleFr: 'IA Multimodale Omnicanale (WhatsApp, Instagram, Audio & Appels)',
    subtitle: 'Unified Inbox, Speech-to-Speech Voice Calling, Image Recognition & DM Automations',
    subtitleFr: 'Boîte Unifiée, Appels Téléphoniques Vocaux IA, OCR Images & DMs',
    category: 'omnichannel',
    primaryRepo: 'chatwoot/chatwoot',
    repoUrl: 'https://github.com/chatwoot/chatwoot',
    stars: '22.8k ⭐',
    channels: ['WhatsApp (Cloud & Baileys)', 'Instagram DMs', 'Facebook Messenger', 'Live Phone Calls (WebRTC/SIP)', 'Email'],
    modalities: ['Text', 'Audio / Voice Notes', 'Image OCR', 'Realtime Calls'],
    summary:
      'The ultimate open-source multimodal customer engagement infrastructure. Unifies WhatsApp, Instagram Direct, Facebook Messenger, and phone calls into a shared inbox. Uses Evolution API for messaging, Whisper & ElevenLabs for voice note speech-to-speech, and LiveKit/Vocode to answer live telephone calls autonomously with sub-second latency.',
    summaryFr:
      'L’infrastructure d’engagement client multimodale open source ultime. Centralise WhatsApp, Instagram, Messenger et les appels téléphoniques dans une boîte partagée. Utilise Evolution API pour les messages, Whisper/ElevenLabs pour l’audio et LiveKit/Vocode pour décrocher et dialoguer en direct par téléphone.',
    ecosystem: [
      {
        name: 'Chatwoot Engine',
        repo: 'chatwoot/chatwoot',
        role: 'Unified shared customer inbox with human agent escalation',
        stars: '22.8k',
      },
      {
        name: 'Evolution API',
        repo: 'evolution-foundation/evolution-api',
        role: 'WhatsApp & Instagram gateway (voice notes, text, media OCR)',
        stars: '5.6k',
      },
      {
        name: 'LiveKit Voice Agents',
        repo: 'livekit/agents',
        role: 'Realtime WebRTC/SIP telephone voice AI calling agent (< 450ms)',
        stars: '7.8k',
      },
      {
        name: 'Vocode Core',
        repo: 'vocodedev/vocode-core',
        role: 'Conversational voice bot orchestration for inbound/outbound calls',
        stars: '4.9k',
      },
    ],
    pipelineNodes: [
      {
        step: '01',
        name: 'Omnichannel Event Ingest',
        nameFr: 'Réception Omnicanale',
        description: 'Customer reaches out via Phone Call, WhatsApp voice note, Instagram DM, or Messenger.',
        descriptionFr: 'Le client appelle par téléphone, envoie un vocal WhatsApp ou un DM Instagram/Facebook.',
        tech: 'Evolution API / LiveKit SIP',
        status: 'success',
      },
      {
        step: '02',
        name: 'Modality Router & Audio STT',
        nameFr: 'Routage & Transcription Vocale',
        description: 'If voice call or audio note, real-time STT processes audio stream; if receipt photo, OCR extracts text.',
        descriptionFr: 'Si appel ou note vocale, transcription temps réel; si photo, extraction OCR immédiate.',
        tech: 'Deepgram / Whisper STT',
        status: 'success',
      },
      {
        step: '03',
        name: 'Multimodal AI Reasoning',
        nameFr: 'Raisonnement IA Multimodal',
        description: 'Understands client question in French, Darija, or English; queries company databases & pricing.',
        descriptionFr: 'Compréhension en français, darija ou anglais; consultation des tarifs et disponibilités.',
        tech: 'Gemini 2.5 Flash / FastLLM',
        status: 'success',
      },
      {
        step: '04',
        name: 'Conversational Voice & Response',
        nameFr: 'Réponse Vocale & Résolution',
        description: 'Speaks back to phone caller in natural voice (< 450ms) or replies on WhatsApp/Instagram with media.',
        descriptionFr: 'Répond au téléphone avec une voix naturelle (< 450ms) ou envoie le message WhatsApp/Instagram.',
        tech: 'LiveKit TTS / Evolution API',
        status: 'success',
      },
    ],
    envTemplate: `# Omnichannel Voice & Messaging Stack (.env)
CHATWOOT_BASE_URL="http://localhost:3000"
CHATWOOT_API_TOKEN="cw_live_tok_xxxxxxxx"
EVOLUTION_API_KEY="B6D711FCDE4D4FD5936544120E713976"
EVOLUTION_SERVER_URL="http://localhost:8080"
LIVEKIT_URL="wss://livekit.ghenasystems.com"
LIVEKIT_API_KEY="devkey"
LIVEKIT_API_SECRET="secret"
DEEPGRAM_API_KEY="dg_live_xxxxxxxxxxxx"
ELEVENLABS_API_KEY="eleven_live_xxxxxxx"`,
    dockerCompose: `version: '3.8'
services:
  chatwoot-app:
    image: chatwoot/chatwoot:latest
    ports:
      - "3000:3000"
    environment:
      - RAILS_ENV=production
      - REDIS_URL=redis://redis:6379
      - POSTGRES_HOST=postgres
  evolution-api:
    image: atendai/evolution-api:latest
    ports:
      - "8080:8080"
    environment:
      - SERVER_TYPE=http
      - AUTHENTICATION_API_KEY=B6D711FCDE4D4FD5936544120E713976
  livekit-voice-server:
    image: livekit/livekit-server:latest
    ports:
      - "7880:7880"
      - "7881:7881"
      - "7882:7882/udp"
  postgres:
    image: postgres:15-alpine
  redis:
    image: redis:7-alpine`,
    cliCloneScript: `# Clone Omnichannel Calling & Messaging Engine to HANIDEVINF (using --depth 1 for fast, reliable download)
git clone --depth 1 https://github.com/chatwoot/chatwoot.git omnichannel-chatwoot-inbox
git clone --depth 1 https://github.com/evolution-foundation/evolution-api.git omnichannel-evolution-api
git clone --depth 1 https://github.com/livekit/agents.git voice-calling-livekit-agents
git clone --depth 1 https://github.com/vocodedev/vocode-core.git voice-vocode-core
# Docker-compose will orchestrate WhatsApp, Instagram, and Realtime Phone Calling!`,
  },
];
