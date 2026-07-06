# 4. System Architecture

## 4.1 Architectural Style

CricConnect follows a **three-tier client–server architecture** with a **real-time event layer**:

1. **Presentation tier** — React SPA (Vite + Tailwind)
2. **Application tier** — Express REST API + Socket.IO
3. **Data tier** — MongoDB (Mongoose ODM)

## 4.2 High-Level Architecture

```mermaid
flowchart TB
    subgraph Client["Client Tier (Browser)"]
        UI[React Pages & Components]
        Redux[Redux Toolkit - Auth]
        Axios[Axios HTTP Client]
        SockC[Socket.IO Client]
    end

    subgraph Server["Application Tier (Node.js)"]
        Express[Express REST API]
        AuthMW[JWT Auth Middleware]
        Ctrl[Controllers]
        SockS[Socket.IO Server]
        Utils[Stats / NRR / AI Summary]
    end

    subgraph Data["Data Tier"]
        Mongo[(MongoDB)]
    end

    UI --> Redux
    UI --> Axios
    UI --> SockC
    Axios --> Express
    SockC --> SockS
    Express --> AuthMW --> Ctrl
    Ctrl --> Mongo
    Ctrl --> Utils
    SockS --> Ctrl
```

## 4.3 Layer Responsibilities

### 4.3.1 Frontend (`client/`)

| Layer | Path | Responsibility |
|-------|------|----------------|
| Pages | `src/pages/` | Route-level screens |
| Components | `src/components/` | Reusable UI, scoring widgets |
| Store | `src/store/` | Auth state (Redux) |
| Services | `src/services/api.js` | HTTP client, JWT header |
| Socket | `src/socket/socket.js` | Match room join/leave |

### 4.3.2 Backend (`server/`)

| Layer | Path | Responsibility |
|-------|------|----------------|
| Routes | `routes/` | URL → controller mapping |
| Controllers | `controllers/` | Business logic |
| Models | `models/` | Mongoose schemas |
| Middleware | `middleware/` | Auth, error handling |
| Utils | `utils/` | NRR, points, stats, QR, AI summary |
| Sockets | `sockets/scoreSocket.js` | Room management |

## 4.4 Deployment Architecture (Recommended)

```mermaid
flowchart LR
    User[Users] --> CDN[Vercel / Netlify\nReact Static]
    User --> API[Render / Railway\nNode + Socket.IO]
    API --> Atlas[MongoDB Atlas]
    API --> Cloud[Cloudinary\noptional media]
```

| Component | Technology | Port / URL |
|-----------|------------|------------|
| Frontend | Vite build → static host | `https://criconnect.vercel.app` |
| Backend | Node.js + Express | `https://api.criconnect.com` |
| Database | MongoDB Atlas | Connection string in `MONGO_URI` |
| Real-time | Socket.IO on same server | `VITE_SOCKET_URL` |

## 4.5 Authentication Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant A as Auth API
    participant D as MongoDB

    C->>A: POST /api/auth/login {email, password}
    A->>D: Find user, bcrypt compare
    D-->>A: User document
    A-->>C: JWT token + user payload
    C->>C: Store token (Redux + localStorage)
    C->>A: GET /api/... Authorization: Bearer JWT
    A->>A: authMiddleware verifies JWT
    A-->>C: Protected resource
```

## 4.6 Live Scoring Flow

```mermaid
sequenceDiagram
    participant Scorer as Scorer UI
    participant API as Scoring API
    participant DB as MongoDB
    participant IO as Socket.IO
    participant Fan as Spectator UI

    Scorer->>API: POST /scoring/:id/ball
    API->>DB: Update Match innings + create Ball
    API->>DB: Update player career stats
    API->>IO: emit score:update to match:id
    IO->>Fan: score:update {match, ball, commentary}
    Fan->>Fan: Update scoreboard + commentary
```

## 4.7 Match Lifecycle State Machine

```mermaid
stateDiagram-v2
    [*] --> scheduled
    scheduled --> live: POST /matches/:id/start
    live --> innings_break: POST /end-innings (1st inn.)
    innings_break --> live: 2nd innings auto-created
    live --> completed: POST /complete
    scheduled --> abandoned: manual
    live --> abandoned: manual
    completed --> [*]
```

## 4.8 Security Architecture

| Concern | Implementation |
|---------|----------------|
| Authentication | JWT (Bearer token) |
| Password storage | bcrypt (10 rounds) |
| Authorization | Role checks in `authMiddleware` + `ProtectedRoute` |
| CORS | Whitelist `CLIENT_URL` |
| Input | JSON body parsing; validation in controllers |
| Secrets | `.env` (not committed) |

## 4.9 Technology Stack Summary

| Category | Choice | Version (approx.) |
|----------|--------|-------------------|
| Runtime | Node.js | 18+ |
| Frontend framework | React | 19 |
| Build tool | Vite | 8 |
| Styling | Tailwind CSS | v4 |
| State | Redux Toolkit | 2.x |
| Routing | React Router | 7 |
| HTTP | Axios | 1.x |
| Real-time | Socket.IO | 4.x |
| Backend | Express | 4.x |
| ODM | Mongoose | 8.x |
| Charts | Recharts | 2.x |
| API docs | Swagger UI | 5.x |
