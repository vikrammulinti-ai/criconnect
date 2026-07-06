# CricConnect

**MERN stack** cricket platform for gully, college, and local tournaments — live scoring, stats, social feed, recruitment, auctions, and analytics.

## Documentation (capstone foundation)

Full planning and report documents live in **[`docs/`](./docs/README.md)**:

| Doc | Topic |
|-----|-------|
| [Problem statement](./docs/01-problem-statement.md) | Objectives, scope, success criteria |
| [Literature survey](./docs/02-literature-survey.md) | Gap analysis vs existing apps |
| [Personas & use cases](./docs/03-user-personas-and-use-cases.md) | Actors, UML, detailed flows |
| [System architecture](./docs/04-system-architecture.md) | Layers, sequences, deployment |
| [Database schema](./docs/05-database-schema.md) | ER diagram, collections |
| [SRS](./docs/06-srs-functional-requirements.md) | Functional & non-functional requirements |
| [UI screen mapping](./docs/07-ui-screen-mapping.md) | Figma ↔ React routes |
| [Project report (IEEE)](./docs/08-project-report.md) | Full capstone report draft |
| [Viva demo script](./docs/09-viva-demo-script.md) | 15-minute presentation flow |
| [Authentication](./docs/10-authentication.md) | JWT, roles, route protection |

## Quick start

```bash
# Prerequisites: Node 18+, MongoDB running locally (or Atlas URI in server/.env)

npm run install:all
# Copy server/.env.example → server/.env and set MONGO_URI + JWT_SECRET

npm run dev          # API :5000 + UI :5173
npm run seed         # optional: demo users, teams, tournament, match (MongoDB must be running)
```

- Demo logins after seed: `organizer@criconnect.com` / `demo123`, `scorer@criconnect.com` / `demo123`

- API health: http://localhost:5000/api/health  
- Swagger: http://localhost:5000/api/docs  

## Project structure (refined)

```
criconnect/
├── client/                 # React + Vite + Tailwind + Redux + Socket.IO client
│   └── src/
│       ├── components/     # UI (common, cards, scoring, layout)
│       ├── pages/          # Route screens (auth/, matches/, teams/, …)
│       ├── store/          # Redux (auth slice)
│       ├── services/       # Axios API
│       └── socket/         # Real-time match rooms
├── server/                 # Express + MongoDB + Socket.IO
│   ├── config/
│   ├── controllers/        # REST handlers
│   ├── models/             # Mongoose schemas
│   ├── routes/
│   ├── utils/              # Stats, NRR, AI summary, QR
│   ├── sockets/            # Live score broadcast
│   ├── docs/               # Swagger
│   ├── seed.js             # Dev/demo database seed
│   └── server.js           # HTTP + Socket.IO entry
└── package.json            # Root scripts (concurrent dev)
```

## Roles

| Role | Capabilities |
|------|----------------|
| **admin / organizer** | Tournaments, verify players, recruitment, analytics, auctions |
| **scorer** | Ball-by-ball live scoring |
| **player** | Profile, stats, apply to recruitment |
| **viewer** | Follow, feed, watch live scores |

## Feature phases

### Phase 1 — MVP (implemented)
- JWT auth + role-based routes  
- Teams, players, tournaments, matches  
- Manual live scoring + ball-by-ball commentary  
- Socket.IO live score updates  
- Auto stats (runs, SR, economy, MVP, orange/purple cap)  
- Points table + NRR  
- AI match summary on completion  
- QR codes (team / tournament / match)  
- Social posts + likes  
- Recruitment marketplace  
- Notifications model + API  
- Analytics dashboard + college leaderboard  
- Auction schema + bid API  
- Stream link on matches  
- Team jersey color / branding fields  

### Phase 2 — Next
- Cloudinary uploads (highlights, logos)  
- Full follow feed + personalized notifications  
- Undo last ball  
- Match create forms in UI  
- Redis caching  

### Phase 3 — Advanced
- Docker + CI/CD production deploy  
- Push notifications  
- Enhanced auction UI  

## Key API routes

| Module | Endpoints |
|--------|-----------|
| Auth | `POST /api/auth/register`, `login`, `GET /me` |
| Teams | `CRUD /api/teams` |
| Players | `GET /api/players`, `leaderboard`, `POST /:id/verify` |
| Tournaments | `CRUD`, `GET /:id/points-table` |
| Matches | `CRUD`, `POST /:id/start`, `PUT /:id/stream` |
| Scoring | `POST /:matchId/ball`, `GET commentary`, `complete` |
| Social | `GET/POST /api/posts`, `like`, `comment` |
| Recruitment | `GET/POST`, `POST /:id/apply` |
| Analytics | `GET /dashboard`, `/tournament/:id`, `/colleges` |
| Auction | `GET/POST`, `POST /:id/bid` |
| Follow | `POST /user|team|tournament/:id` |

## Socket events

- Client → `join:match` / `leave:match`  
- Server → `score:update`, `innings:end`, `match:complete`, `auction:bid`  

## Tech stack

**Frontend:** React, Vite, Tailwind CSS v4, Redux Toolkit, React Router, Axios, Socket.IO client, Recharts  

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, Socket.IO, QRCode, Swagger  

**Deploy (recommended):** Vercel (client), Render (API), MongoDB Atlas, Cloudinary  

## Figma prototype

Use the prompt from your planning doc in Figma AI — all screens (landing, dashboards, live scoring, auction, feed, analytics, QR, AI summary) map 1:1 to routes in `client/src/pages/`.

## License

MIT — capstone / portfolio use.
