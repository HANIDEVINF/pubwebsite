# 🏥 Clinic & Healthcare Practice Automation Engine
> Designed for Aesthetic Medicine Clinics (Tadjmeel Clinica), Private Practices & Dental Centers.

## 🚀 Overview
An end-to-end open-source clinical workflow engine connecting **Medplum** (FHIR-compliant patient records & EHR), **Cal.com** (doctor appointment scheduling), and **n8n** (event-driven logic engine) with **WhatsApp** and **Tadjmeel Doctor Desktop (Electron)**.

## 🏗️ Architecture
1. **Patient Inbound**: Patient reaches out via WhatsApp or Clinic Web Portal.
2. **Audio Transcription**: Whisper STT converts voice notes to structured symptom records.
3. **FHIR Record Query**: Checks Medplum for patient medical history, allergies, and practitioner schedule.
4. **Doctor Workspace Sync**: Appointment pushes instantly to Doctor Electron Workspace; WhatsApp confirmation with clinic GPS location sent to patient.

## 📦 Quick Start (Docker Compose)
```bash
docker compose up -d
```
Access points:
- **Medplum Clinical EHR**: `http://localhost:8103`
- **n8n Workflow Engine**: `http://localhost:5678`
- **Postgres Database**: `localhost:5432`

## 📄 License
MIT License · Built by GHENA SYSTEMS (HANIDEVINF)
