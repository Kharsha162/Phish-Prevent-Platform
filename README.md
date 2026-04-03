# Phish Prevent Platform

## Overview
A comprehensive phishing prevention platform integrating:

- **APDN**: Adaptive Phishing Deception Network (honeypots, honeytokens)
- **CBUS**: Cognitive Behavioral User Shield (behavioral interventions)
- **DPSN**: Dynamic Phishing Sinkhole Network (DNS & traffic capture)
- **ICDC**: Identity Cloaking & Domain Camouflage (dynamic aliases)
- **HAPF**: Human-in-the-Loop AI Phishing Firewall (AI + human validation)
- **TTSL**: Transactional Trust Scoring Layer (real-time transaction verification)
- **AGDP**: AI-Generated Decoy Personas (synthetic employee identities)

## Tech Stack
- **Backend**: Node.js + Express
- **Frontend**: React + Vite + Nginx
- **Database**: MySQL/PostgreSQL (optional, configured in API)
- **Docker**: Containerized services for easy deployment
- **Extensions**: Browser extension for endpoint integration

## Running the Platform
```bash
docker-compose up --build

Frontend: http://localhost

API: http://localhost:4000/api

Sinkhole: http://localhost:5000


---

### 2. `.env`
```env
# API
PORT=4000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_NAME=phish_prevent

# Sinkhole
SINK_PORT=5000

# Frontend
VITE_API_BASE_URL=http://localhost:4000/api
