# 📞 Omnichannel Multimodal AI (WhatsApp, Instagram, Audio & Voice Calls)
> Unified Conversational Inbox with Speech-to-Speech Voice Calling & Multimodal Vision OCR.

## 🚀 Overview
The definitive open-source multimodal customer engagement engine:
- **Chatwoot**: Shared inbox unifying WhatsApp, Instagram Direct, Facebook Messenger, and Web chat.
- **Evolution API**: WhatsApp & Instagram gateway supporting text, audio voice notes (Whisper STT & ElevenLabs TTS), and photo OCR.
- **LiveKit Agents & Vocode**: Real-time telephone voice AI agent that answers incoming calls over SIP/WebRTC with natural conversation in $< 450\text{ms}$.

## 🏗️ Architecture
1. **Multi-Channel Ingest**: Incoming WhatsApp voice note, Instagram DM, or Phone Call.
2. **Modality Router**: Transcribes voice notes or processes live telephone audio stream.
3. **AI Reasoning**: LLM understands context in French, Darija, or English; queries company inventory or clinic appointments.
4. **Natural Speech Resolution**: Speaks back to phone caller or replies on WhatsApp with structured message.

## 📦 Quick Start (Docker Compose)
```bash
docker compose up -d
```
Access points:
- **Chatwoot Inbox**: `http://localhost:3000`
- **Evolution API**: `http://localhost:8080`
- **LiveKit Voice Agent**: `http://localhost:7880`

## 📄 License
MIT License · Built by GHENA SYSTEMS (HANIDEVINF)
