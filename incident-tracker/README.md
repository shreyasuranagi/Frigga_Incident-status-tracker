# Incident & Status Page Tracker

## 1. Description
Small teams often report outages in scattered chat messages. This MERN app gives one status board showing service health and an auditable incident timeline.

## 2. Features
- Overall health banner and last-updated time
- Add services, change status, run a simulated check
- Report incidents, filter by status and severity, expand timelines, delete
- Enforced workflow: investigating → identified → monitoring → resolved. Monitoring may return to identified; resolved needs an explicit reopen
- Resolving restores a service to operational only if no other open incident affects it
- Loading, empty, validation and API error states

## 3. Technologies
MongoDB, Mongoose, Express 5, Node.js, Zod, React 18, Vite

## 4. Architecture
React (api.js) → REST → Express routes → Zod validation → transition guard → Mongoose → MongoDB.
Errors go to one handler: 400 invalid input, 404 missing, 409 conflict or bad transition, 500 unexpected.

```
backend/
  src/  app.js server.js seed.js constants.js transitions.js validation.js
        models/index.js  routes/{services,incidents}.js  middleware/errors.js
  test/smoke.test.js
  package.json .env.example
frontend/
  src/  main.jsx App.jsx api.js labels.js styles.css
        components/{StatusBanner,Services,IncidentFeed,CreateIncident,UpdateStatus,Modal}.jsx
  index.html vite.config.js package.json .env.example
```

| Method | Path | Notes |
|---|---|---|
| GET | /api/health | 503 if database is down |
| GET, POST | /api/services | |
| PATCH | /api/services/:id/status | |
| POST | /api/services/:id/check | mock result |
| GET, POST | /api/incidents | ?status= &severity= , newest 100 |
| PATCH | /api/incidents/:id/status | {status, message, reopen?} |
| DELETE | /api/incidents/:id | 204 or 404 |

## 5. Setup
Needs Node.js 20+ and MongoDB (local Community Server, or a free Atlas connection string).

```
cd backend
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run seed              # WARNING: deletes existing services and incidents
cd ../frontend
npm install
cp .env.example .env
```

## 6. Run
Terminal 1: `cd backend && npm run dev`
Terminal 2: `cd frontend && npm run dev`, then open http://localhost:5173

Test (with the backend running): `cd backend && npm test`. It covers the lifecycle, 400, 404 and 409 cases. It leaves one "Test …" service behind; re-seed to clear it.

Quick curl checks:
```
curl http://localhost:5000/api/health
curl -X DELETE http://localhost:5000/api/incidents/000000000000000000000000   # 404
```

## 7. Screenshots / demo checklist
- [ ] Status board (screenshot)
- [ ] Create incident with validation error (screenshot)
- [ ] Timeline after resolving (screenshot)
- [ ] 2-minute demo video link

## 8. AI development experience
The initial code was generated with Claude (Anthropic). I then used Code0 for: _describe after doing the tasks_.

## 9. Code0 tasks
| Task / prompt | How Code0 helped | What I verified myself | Outcome |
|---|---|---|---|
| _fill in_ | | | |
| _fill in_ | | | |
| _fill in_ | | | |

## Known limitations
- No authentication or roles: anyone with access can change data
- Health checks are random mocks
- No pagination, live updates or frontend automated tests
- Writes to incidents and services are not in one transaction
- Services cannot be edited or deleted
