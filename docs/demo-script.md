# Demo Script — Adaptive Phishing Prevention Platform (SIH Video)

> Purpose: a concise, repeatable demo script that exercises every module (APDN, CBUS, DPSN, ICDC, HAPF, TTSL, AGDP) and shows the dashboard, honeypots, sinkhole, aliasing, human queue, transaction gating, and decoy personas.

---

## Before you record — checklist

* [ ] Project files present (root, `api/`, `frontend/`, `extension/`, `honeypot/`, `decoy-generator/`, `sinkhole/`).
* [ ] Node.js (v18+), npm, Python 3 installed locally (if not using Docker).
* [ ] Docker & Docker Compose installed if you plan to run via containers.
* [ ] Port availability: API (4000), Frontend (5173 mapped to nginx 80), Sinkhole (8000).
* [ ] Browser (Chrome) in Developer Mode for loading the extension.
* [ ] Optional: VS Code open with project root for live edits during demo.
* [ ] Demo account list / script printed so you won't lose flow.

---

## Quick start (Docker method) — commands to run

Open a terminal in project root and run:

```bash
docker compose build
docker compose up -d

docker compose exec api npm run init-db  # initialize DB if needed
```

Check health:

* API health: `http://localhost:4000/health`
* Frontend: `http://localhost:5173`
* Sinkhole: `http://localhost:8000/health`

---

## Quick start (local dev — no Docker)

Open three terminals:

1. API

```bash
cd api
npm install
npm run init-db
npm run dev
```

2. Frontend

```bash
cd frontend
npm install
npm run dev
```

3. Sinkhole (optional)

```bash
cd sinkhole
npm install
node sink.js
```

Load the extension in Chrome:

* `chrome://extensions` > Enable Developer Mode > Load unpacked > select `extension/`

---

## Demo flow & script (timestamped plan)

00:00 — Opening shot

* Show project title / VS Code tree.
* Narrate overview of modules.

00:20 — Dashboard open

* Open `http://localhost:5173`

00:45 — APDN

```bash
curl -X POST http://localhost:4000/api/apdn/check-url -H "Content-Type: application/json" -d '{"url":"http://tiny-bad-example.tk/login?redirect=evil","source":"demo-email"}'
```

* Show dashboard captured attack.

01:45 — CBUS

```bash
curl -X POST http://localhost:4000/api/cbus/check -H "Content-Type: application/json" -d '{"url":"http://tiny-bad-example.tk/login?x=1"}'
```

* Show extension popup/advice.

02:30 — DPSN

```bash
curl -X POST http://localhost:4000/api/dpsn/log -H "Content-Type: application/json" -d '{"path":"/evil/path","headers":{"user-agent":"curl"},"body":"sample"}'
```

* Show sinkhole captures + map.

03:00 — ICDC

```bash
curl -X POST http://localhost:4000/api/icdc/create-alias -H "Content-Type: application/json" -d '{"realEmail":"alice@company.test","ttlDays":7}'
```

```bash
curl "http://localhost:4000/api/icdc/hit?alias=alice.alias.abcdef12@alias.local"
```

* Show alias destroyed + fingerprint in dashboard.

03:45 — HAPF

```bash
curl -X POST http://localhost:4000/api/hapf/submit -H "Content-Type: application/json" -d '{"type":"suspicious-email","payload":{"from":"unknown@weirddomain.test","subject":"Urgent payment"}}'
```

* Show pending review, approve/deny, real-time feedback.

04:15 — TTSL

```bash
curl -X POST http://localhost:4000/api/ttsl/score -H "Content-Type: application/json" -d '{"amount":1500,"recipient":"vendor@external.com","orig_domain":"http://tiny-bad-example.tk"}'
```

* Show scoring & block action in dashboard.

04:45 — AGDP

```bash
python decoy-generator/generate.py -n 20
curl -X POST http://localhost:4000/api/agdp/load-sample
```

* Show dashboard decoys & simulate interaction.

05:30 — Wrap-up

* Show summary cards: Honeypot captures, alias destroyed, pending HAPF tasks, blocked transactions, decoy interactions, sinkhole map.

06:00 — Troubleshooting

* Empty DB: `npm run init-db`
* API not reachable: check `docker compose ps` / `docker compose logs api`
* Frontend 404: check build or dev server
* Extension popup missing: ensure loaded correctly + background console OK

---

## Safety & Ethics Reminder

> All honeypots, decoy accounts, and traffic in this demo are synthetic and local to this lab. Do not deploy honeypots or intercept live traffic in production without legal review and appropriate safeguards.
