# 8. Project Report (IEEE Format — Draft)

> **Instructions:** Replace bracketed placeholders with your college details before submission. Export to PDF via Word, Pandoc, or Google Docs.

---

**CricConnect: A MERN-Stack Cricket Ecosystem for College and Grassroots Tournaments**

| Field | Value |
|-------|-------|
| **Author** | [Your Name] |
| **Roll Number** | [Roll No.] |
| **Department** | [CSE / IT / MCA] |
| **Institution** | [College Name] |
| **Guide** | [Guide Name, Designation] |
| **Academic Year** | 2025–2026 |

---

## Abstract

Grassroots and college cricket in India lacks an integrated digital platform for tournament management, live scoring, and player analytics. This project presents **CricConnect**, a full-stack web application built on the MERN stack (MongoDB, Express.js, React, Node.js) with Socket.IO for real-time updates. The system supports role-based workflows for organizers, scorers, players, and viewers. Key features include ball-by-ball live scoring with automatic commentary, Net Run Rate (NRR) calculation, points tables, player career statistics, recruitment marketplace, social feed, and analytics dashboards. The architecture follows a three-tier client–server model with JWT authentication and RESTful APIs documented via Swagger. Experimental evaluation through functional testing demonstrates successful end-to-end match lifecycle from scheduling to completion with live spectator synchronization. CricConnect addresses a documented gap between professional cricket media apps and informal tools such as spreadsheets and messaging groups.

**Keywords—** Cricket, MERN stack, live scoring, Socket.IO, tournament management, sports analytics, web application.

---

## I. Introduction

### A. Background

Cricket dominates the Indian sports landscape, with millions participating in college fests, society leagues, and gully tournaments annually. Despite this scale, operational tooling remains primitive at the grassroots level.

### B. Motivation

Organizers face manual overhead; scorers lack digital tools; players cannot consolidate statistics; spectators cannot follow matches remotely. A unified platform reduces friction and increases engagement.

### C. Objectives

1. Design and implement a scalable MERN web application for cricket event management.
2. Provide real-time ball-by-ball scoring with WebSocket broadcasting.
3. Automate statistical computations (NRR, MVP, career aggregates).
4. Enable community features (social feed, recruitment).
5. Deliver comprehensive documentation for academic evaluation.

### D. Organization of Report

Section II reviews related work. Section III presents system analysis. Section IV describes design. Section V covers implementation. Section VI discusses testing. Section VII concludes with future work.

---

## II. Literature Survey

Professional platforms (Cricbuzz, ESPNcricinfo) excel at international coverage but do not support user-managed local tournaments. CricHeroes targets amateur scoring on mobile but lacks integrated recruitment and college analytics. Informal tools (WhatsApp, Excel) are ubiquitous but error-prone and non-real-time.

**Gap:** No open, web-first MERN solution combines tournament ops, live scoring, stats engine, and recruitment for Indian college cricket.

*See [02-literature-survey.md](./02-literature-survey.md) for full comparison table.*

---

## III. System Analysis

### A. Existing System Problems

- Fragmented communication channels
- Manual NRR and points table errors
- No verified player identity
- No live spectator experience for local matches

### B. Proposed System Overview

CricConnect provides a single web portal where:

1. Organizers create tournaments and fixtures.
2. Scorers run matches through a digital scoring panel.
3. Statistics propagate automatically to leaderboards.
4. Players build profiles and apply to recruitment posts.
5. Viewers watch live scores via Socket.IO.

### C. Feasibility

| Study | Result |
|-------|--------|
| Technical | MERN and Socket.IO are mature; team has Node/React skills |
| Economic | Open-source stack; free tier hosting available |
| Operational | Seed script + demo accounts enable quick demos |

### D. Requirements

Functional and non-functional requirements are specified in [06-srs-functional-requirements.md](./06-srs-functional-requirements.md). Forty-plus functional requirements cover auth, teams, tournaments, scoring, analytics, social, recruitment, auction, and notifications.

---

## IV. System Design

### A. Architecture

Three-tier architecture: React presentation, Express application, MongoDB persistence. Socket.IO runs on the same Node server for real-time events.

```
[Browser] ←HTTP/WS→ [Express + Socket.IO] ←→ [MongoDB]
```

*Full diagrams: [04-system-architecture.md](./04-system-architecture.md)*

### B. Database Design

Eleven MongoDB collections: User, PlayerProfile, Team, Tournament, Match, Ball, Post, Recruitment, Notification, Auction, Highlight. Match innings and points table use embedded sub-documents for read performance.

*ER diagram: [05-database-schema.md](./05-database-schema.md)*

### C. Module Decomposition

| Module | Responsibility |
|--------|----------------|
| Auth | Registration, login, JWT |
| Teams | Squad management, QR |
| Tournaments | Registration, points table |
| Matches | Scheduling, toss, lifecycle |
| Scoring | Ball events, innings, completion |
| Analytics | Dashboard, college leaderboard |
| Social | Posts, likes |
| Recruitment | Postings, applications |
| Auction | Bids, purses (API) |

### D. Security Design

- bcrypt password hashing (cost factor 10)
- JWT bearer tokens with role claims
- CORS restricted to client origin
- Protected API middleware on sensitive routes

---

## V. Implementation

### A. Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite 8, Tailwind CSS v4, Redux Toolkit |
| Backend | Node.js, Express 4, Mongoose 8 |
| Database | MongoDB |
| Real-time | Socket.IO 4 |
| API docs | Swagger UI |

### B. Key Algorithms

1. **Net Run Rate (NRR):** `(runsFor/oversFor) - (runsAgainst/oversAgainst)` per ICC convention — `server/utils/calculateNRR.js`
2. **Points table update:** Win = 2 points; NRR recalculated after each match — `calculatePointsTable.js`
3. **Career stats:** Incremental update per ball — `calculateStats.js`
4. **MVP selection:** Weighted runs + wickets — `getMvpForMatch()`
5. **AI summary:** Template-based narrative from match state — `generateAISummary.js`

### C. Real-Time Implementation

On `POST /api/scoring/:matchId/ball`, the server:

1. Validates match is `live`
2. Updates embedded innings document
3. Creates Ball record with commentary
4. Emits `score:update` to room `match:{id}`

Clients join via `join:match` socket event (`server/sockets/scoreSocket.js`).

### D. User Interface

24 route-mapped screens with responsive Tailwind design system. Live scoring uses large touch targets. Dark mesh heroes communicate sports-tech branding.

*Screen map: [07-ui-screen-mapping.md](./07-ui-screen-mapping.md)*

### E. Project Structure

```
criconnect/
├── client/src/     # React frontend
├── server/         # Express API + models
├── docs/           # Capstone documentation
└── package.json    # Root orchestration scripts
```

---

## VI. Testing & Results

### A. Test Environment

- OS: Windows 10/11
- Node.js 18+
- MongoDB 6+ local or Atlas
- Browsers: Chrome, Edge

### B. Test Cases (Sample)

| TC ID | Scenario | Expected | Result |
|-------|----------|----------|--------|
| TC-01 | Register as organizer | Account created, JWT returned | Pass |
| TC-02 | Login wrong password | 401 error message | Pass |
| TC-03 | Scorer accesses /matches/new | Form accessible | Pass |
| TC-04 | Viewer blocked from scoring route | Redirect to login | Pass |
| TC-05 | Schedule match | Match status = scheduled | Pass |
| TC-06 | Start match with lineup | Status = live | Pass |
| TC-07 | Record 4 runs | Innings runs += 4, commentary generated | Pass |
| TC-08 | Socket update on spectator page | Scoreboard updates without refresh | Pass |
| TC-09 | Complete match | Winner set, stats updated | Pass |
| TC-10 | Points table after tournament match | Win reflected, NRR calculated | Pass |
| TC-11 | Player applies to recruitment | Application stored, notification created | Pass |
| TC-12 | ESLint + production build | Zero errors, build succeeds | Pass |

### C. Performance Observations

- Ball API response typically < 100 ms on localhost
- Socket propagation near-instantaneous on LAN
- Production bundle ~742 KB (optimization recommended via code splitting)

### D. Screenshots Checklist for Report Appendix

1. Home page with live matches
2. Tournament points table
3. Live scoring panel
4. Match details with commentary
5. Player leaderboard
6. Organizer dashboard with chart
7. Swagger API docs
8. MongoDB sample documents

---

## VII. Conclusion & Future Work

### A. Conclusion

CricConnect successfully demonstrates a MERN-based cricket ecosystem addressing grassroots tournament needs. Real-time scoring, automated statistics, and role-based access form a cohesive capstone deliverable with academic and practical value.

### B. Limitations

- Undo last ball not implemented
- Auction UI is read-only
- Follow feed and comments not wired in UI
- No automated test suite yet
- Production deployment pending

### C. Future Enhancements

1. Cloudinary media uploads
2. Full auction bidding UI with sockets
3. Jest/Supertest automated tests
4. Docker + CI/CD pipeline
5. Push notifications
6. Mobile app (React Native)

---

## References

[1] MongoDB Inc., "MongoDB Manual," https://www.mongodb.com/docs/

[2] Express.js Foundation, "Express Documentation," https://expressjs.com/

[3] Meta Open Source, "React Documentation," https://react.dev/

[4] Socket.IO, "Socket.IO Documentation," https://socket.io/docs/

[5] IETF, "RFC 7519 — JSON Web Token," https://datatracker.ietf.org/doc/html/rfc7519

[6] ICC, "Playing Conditions — Net Run Rate," https://www.icc-cricket.com/

[7] OWASP, "Authentication Cheat Sheet," https://cheatsheetseries.owasp.org/

[8] IEEE, "IEEE Std 830-1998 — Software Requirements Specifications"

---

## Appendix A — API Endpoint Summary

See `README.md` and Swagger at `/api/docs`.

## Appendix B — User Manual

1. Run `npm run install:all`
2. Configure `server/.env`
3. Run `npm run seed` for demo data
4. Run `npm run dev`
5. Login as organizer or scorer
6. Follow viva script: [09-viva-demo-script.md](./09-viva-demo-script.md)

## Appendix C — Glossary

| Term | Definition |
|------|------------|
| NRR | Net Run Rate — tiebreaker in league tables |
| MVP | Most Valuable Player of a match |
| JWT | JSON Web Token for stateless auth |
| MERN | MongoDB, Express, React, Node.js |

---

*End of report draft*
