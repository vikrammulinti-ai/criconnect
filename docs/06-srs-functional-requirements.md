# 6. Software Requirements Specification (SRS)

## 6.1 Document Information

| Item | Detail |
|------|--------|
| **Project** | CricConnect |
| **Version** | 1.0 |
| **Type** | Web Application (MERN) |
| **Standard** | IEEE 830-style functional specification |

## 6.2 Functional Requirements

### FR-1: Authentication & User Management

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1.1 | System shall allow user registration with name, email, password, role | High | Implemented |
| FR-1.2 | System shall authenticate users via JWT on login | High | Implemented |
| FR-1.3 | System shall support roles: admin, organizer, scorer, player, viewer | High | Implemented |
| FR-1.4 | System shall return current user profile via `GET /auth/me` | High | Implemented |
| FR-1.5 | System shall hash passwords with bcrypt before storage | High | Implemented |
| FR-1.6 | System shall restrict routes by role on frontend and backend | High | Implemented |

### FR-2: Team Management

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-2.1 | Users shall create teams with name, college, jersey color | High | Implemented |
| FR-2.2 | Team owner shall add players to squad | High | Implemented |
| FR-2.3 | System shall generate QR code for each team | Medium | Implemented |
| FR-2.4 | Users shall view team squad and win/loss record | High | Implemented |
| FR-2.5 | Team owner shall update team details | Medium | Implemented |

### FR-3: Player Profiles

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-3.1 | Players shall edit profile (role, batting style, location) | High | Implemented |
| FR-3.2 | System shall maintain career statistics | High | Implemented |
| FR-3.3 | Users shall view player leaderboard sorted by runs | High | Implemented |
| FR-3.4 | Organizers shall verify players with badge | Medium | API only |
| FR-3.5 | Users shall view individual player stats page | High | Implemented |

### FR-4: Tournament Management

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-4.1 | Organizers shall create tournaments (T10/T20/ODI) | High | Implemented |
| FR-4.2 | Organizers shall register teams to tournament | High | Implemented |
| FR-4.3 | System shall maintain points table with NRR | High | Implemented |
| FR-4.4 | System shall show orange/purple cap leaders | Medium | Implemented |
| FR-4.5 | Users shall schedule matches linked to tournament | High | Implemented |

### FR-5: Match & Live Scoring

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-5.1 | Users shall schedule matches between two teams | High | Implemented |
| FR-5.2 | Scorer shall record toss and opening lineup | High | Implemented |
| FR-5.3 | Scorer shall record runs, extras, wickets per ball | High | Implemented |
| FR-5.4 | System shall auto-generate ball commentary | High | Implemented |
| FR-5.5 | Scorer shall end innings and complete match | High | Implemented |
| FR-5.6 | System shall determine winner and update stats | High | Implemented |
| FR-5.7 | System shall broadcast score updates via WebSocket | High | Implemented |
| FR-5.8 | Scorer shall undo last ball | Low | Not implemented (501) |
| FR-5.9 | Matches may include optional live stream URL | Medium | Implemented |

### FR-6: Statistics & Analytics

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-6.1 | System shall calculate batting average, strike rate, economy | High | Implemented |
| FR-6.2 | System shall compute Net Run Rate for points table | High | Implemented |
| FR-6.3 | System shall assign Player of the Match (MVP) | Medium | Implemented |
| FR-6.4 | System shall generate AI match summary on completion | Medium | Implemented |
| FR-6.5 | Organizers shall view platform analytics dashboard | Medium | Implemented |
| FR-6.6 | Users shall view college leaderboard | Medium | Implemented |

### FR-7: Social & Community

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-7.1 | Users shall create text posts on feed | Medium | Implemented |
| FR-7.2 | Users shall like posts | Medium | Implemented |
| FR-7.3 | Users shall comment on posts | Medium | API only |
| FR-7.4 | Users shall follow users, teams, tournaments | Low | API only |
| FR-7.5 | Users shall view personalized follow feed | Low | API only |

### FR-8: Recruitment

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-8.1 | Organizers shall post recruitment openings | Medium | Implemented |
| FR-8.2 | Players shall apply to openings | Medium | Implemented |
| FR-8.3 | System shall notify organizer on new application | Medium | Implemented |
| FR-8.4 | Organizers shall view and manage applications | Medium | Not implemented |

### FR-9: Auction

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-9.1 | System shall support auction lots with base price | Low | Implemented (API) |
| FR-9.2 | Teams shall place bids within purse limit | Low | Implemented (API) |
| FR-9.3 | UI shall show live auction room with bidding | Low | Partial (read-only UI) |

### FR-10: Notifications

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-10.1 | Users shall receive in-app notifications | Medium | Implemented |
| FR-10.2 | Users shall mark notifications as read | Low | API only |

## 6.3 Non-Functional Requirements

### NFR-1: Performance

| ID | Requirement |
|----|-------------|
| NFR-1.1 | Ball record API response < 500 ms on local network |
| NFR-1.2 | Socket score update latency < 200 ms on LAN |
| NFR-1.3 | Home page load < 3 s on 4G (production build) |

### NFR-2: Usability

| ID | Requirement |
|----|-------------|
| NFR-2.1 | UI shall be responsive (mobile, tablet, desktop) |
| NFR-2.2 | Scoring buttons shall be large enough for touch input |
| NFR-2.3 | Error messages shall be human-readable |

### NFR-3: Security

| ID | Requirement |
|----|-------------|
| NFR-3.1 | Passwords never stored in plain text |
| NFR-3.2 | JWT required for protected API routes |
| NFR-3.3 | `.env` secrets excluded from version control |

### NFR-4: Reliability

| ID | Requirement |
|----|-------------|
| NFR-4.1 | API returns consistent JSON error format |
| NFR-4.2 | MongoDB connection retry on startup failure |

### NFR-5: Maintainability

| ID | Requirement |
|----|-------------|
| NFR-5.1 | Code organized by feature (routes/controllers/models) |
| NFR-5.2 | Swagger documentation at `/api/docs` |
| NFR-5.3 | Seed script for reproducible demo data |

### NFR-6: Compatibility

| ID | Requirement |
|----|-------------|
| NFR-6.1 | Node.js 18 or higher |
| NFR-6.2 | Modern browsers (Chrome, Firefox, Edge, Safari) |

## 6.4 External Interface Requirements

### 6.4.1 User Interfaces

- Web browser SPA at `http://localhost:5173` (dev)
- Minimum viewport width: 320px

### 6.4.2 Hardware Interfaces

- Standard keyboard/mouse or touch screen for scoring

### 6.4.3 Software Interfaces

| Interface | Protocol |
|-----------|----------|
| MongoDB | Mongoose driver |
| Socket.IO | WebSocket / long-polling |
| Cloudinary | REST (optional, future) |

### 6.4.4 Communication Interfaces

- HTTPS in production
- REST JSON over HTTP
- JWT in `Authorization: Bearer` header

## 6.5 Constraints

1. Must use MERN stack for capstone compliance.
2. MongoDB required for persistence.
3. Single-repo monorepo structure (`client/` + `server/`).

## 6.6 Assumptions & Dependencies

1. MongoDB instance is available (local or Atlas).
2. One scorer per match at a time.
3. Users have stable internet during live scoring.
4. Demo data seeded via `npm run seed` for presentations.
