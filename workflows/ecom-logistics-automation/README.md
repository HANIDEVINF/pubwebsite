# 🛍️ E-Commerce Operations & 58-Wilaya Logistics Automation Engine
> Tailored for Algerian & Regional Retail Commerce (ALLURE HOMME, GK STORE, AURA OS).

## 🚀 Overview
Connects **Medusa.js** (headless e-commerce), **n8n** (workflow pipeline), and **Algerian DZD ERP & POS** with nationwide 58-Wilaya delivery tracking (Yalidine, ZR Express) and WhatsApp automated Cash-on-Delivery (COD) dispatch.

## 🏗️ Architecture
1. **Cart Checkout**: Customer validates order on storefront.
2. **WhatsApp Confirmation Bot**: Reaches customer to verify clothing size, delivery address, and wilaya.
3. **Carrier Webhook**: Dispatches tracking ID to Yalidine / ZR Express API.
4. **ERP & G50 Ledger Sync**: Decrements warehouse stock on Magasinier workstation; records revenue entry for Algerian monthly G50 fiscal tax declaration.

## 📦 Quick Start (Docker Compose)
```bash
docker compose up -d
```
Access points:
- **Medusa Backend API**: `http://localhost:9000`
- **n8n E-Com Pipeline**: `http://localhost:5679`
- **Redis Cache**: `localhost:6379`
- **Postgres Database**: `localhost:5432`

## 📄 License
MIT License · Built by GHENA SYSTEMS (HANIDEVINF)
