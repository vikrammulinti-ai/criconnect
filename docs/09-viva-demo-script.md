# 9. Viva Demo Script (15 Minutes)

Use this script for capstone presentation and live demonstration. **Rehearse twice** before viva.

## Pre-demo checklist (5 minutes before)

```bash
cd criconnect
# Ensure MongoDB is running
npm run seed          # reset demo data if needed
npm run dev           # API :5000 + UI :5173
```

| Check | URL / Action |
|-------|----------------|
| API health | http://localhost:5000/api/health |
| Swagger | http://localhost:5000/api/docs |
| Frontend | http://localhost:5173 |
| Demo login ready | organizer@criconnect.com / demo123 |

Open two browser windows side-by-side:
- **Window A:** Scorer (organizer or scorer account)
- **Window B:** Spectator (viewer or incognito, no login required for match view)

---

## Slide 1 — Title (30 seconds)

**Say:**
> "Good morning/afternoon. I present **CricConnect** — a MERN-stack cricket ecosystem for college and grassroots tournaments. It solves fragmented scoring, manual NRR calculation, and lack of live spectator experience for local cricket."

**Show:** Title slide with your name, guide, college logo.

---

## Slide 2 — Problem Statement (1 minute)

**Say:**
> "College organizers use WhatsApp and Excel. Scorers use paper. Players have no verified stats. Fans can't follow live without being at the ground."

**Show:** Pain points table from [01-problem-statement.md](./01-problem-statement.md).

---

## Slide 3 — Objectives & Scope (1 minute)

**Say:**
> "CricConnect provides tournament management, ball-by-ball live scoring with Socket.IO, automatic statistics, recruitment, and analytics — all in one responsive web app with role-based access."

**Show:** Objectives list + architecture diagram from [04-system-architecture.md](./04-system-architecture.md).

---

## Slide 4 — Technology Stack (45 seconds)

**Say:**
> "Frontend: React, Vite, Tailwind, Redux. Backend: Node, Express, Mongoose. Real-time: Socket.IO. Auth: JWT. Database: MongoDB. API documented with Swagger."

---

## LIVE DEMO — Part 1: Landing & Auth (2 minutes)

### Step 1: Home page
- Open http://localhost:5173
- **Say:** "Landing page shows live matches and platform features."
- Scroll to live matches section.

### Step 2: Login
- Click **Login**
- Enter: `organizer@criconnect.com` / `demo123`
- **Say:** "JWT authentication with role-based dashboard access."

### Step 3: Dashboard
- Show organizer dashboard with analytics chart.
- **Say:** "Organizers see platform pulse — users, teams, live matches."

---

## LIVE DEMO — Part 2: Tournament & Teams (2 minutes)

### Step 4: Tournament
- Navigate **Tournaments** → open seeded tournament (or create new)
- **Say:** "Tournament hub shows registered teams, points table, orange and purple cap."
- Point to NRR column and Schedule Match button.

### Step 5: Team
- Open **Teams** → team details
- **Say:** "Squads, win-loss record, QR code for sharing."

---

## LIVE DEMO — Part 3: Live Scoring (5 minutes) ⭐ Core

### Step 6: Schedule or open match
- Go to **Matches** → pick `scheduled` match OR create new
- **Say:** "Fixture links two teams, optional tournament, stream URL."

### Step 7: Start match (Window A)
- Click **Start match** → set toss winner, bat/bowl, striker, non-striker, bowler
- Submit → **Start live scoring**
- **Say:** "Toss and lineup initialize innings document in MongoDB."

### Step 8: Spectator view (Window B)
- Open same match URL: `/matches/{id}`
- **Say:** "Spectators join Socket.IO room `match:id` for real-time updates."

### Step 9: Score balls (Window A)
- Open scoring panel `/matches/{id}/score`
- Record: `4`, `6`, `1`, `Wicket (OUT)`, `Wide`
- **Say:** "Each ball creates a Ball document, updates innings, generates commentary, emits `score:update`."

### Step 10: Show real-time sync (Window B)
- Point to scoreboard and commentary updating in Window B without refresh.
- **Say:** "This is the key differentiator — WebSocket broadcasting."

### Step 11: End innings & complete
- Click **End innings** → score a few balls in 2nd innings
- Click **Complete match**
- **Say:** "System determines winner, updates career stats, points table, NRR, MVP, and AI summary."

### Step 12: Match result (Window B)
- Show completed match with AI summary card.
- **Say:** "Auto-generated match narrative for spectators."

---

## LIVE DEMO — Part 4: Community & Analytics (2 minutes)

### Step 13: Players leaderboard
- **Players** → show ranked list with runs and wickets.

### Step 14: Recruitment
- **Recruit** → show opening → click Apply (as player account if needed)
- **Say:** "Organizers post roles; players apply; notification sent."

### Step 15: College leaderboard
- **Colleges** → university rankings.

### Step 16: Social feed (optional)
- **Feed** → create a post, like a post.

---

## Slide 5 — Database & API (1 minute)

**Say:**
> "Eleven MongoDB collections. Match innings embedded for fast reads; balls stored separately for commentary history."

**Show:** ER diagram from [05-database-schema.md](./05-database-schema.md) OR Swagger UI.

---

## Slide 6 — Testing & Results (1 minute)

**Say:**
> "Functional testing covered auth, scoring, sockets, and stats. ESLint zero errors. Production build passes. Sample test cases in project report."

**Show:** Test case table from [08-project-report.md](./08-project-report.md).

---

## Slide 7 — Conclusion & Future Work (1 minute)

**Say:**
> "CricConnect unifies tournament ops, live scoring, and community for grassroots cricket. Future work: auction bidding UI, Cloudinary uploads, automated tests, and cloud deployment on Vercel + Render + Atlas."

---

## Q&A — Expected Questions & Answers

| Question | Answer |
|----------|--------|
| Why MERN? | JavaScript full-stack; JSON documents fit cricket scorecards; fast prototyping for capstone |
| How does NRR work? | (Runs scored/overs faced) minus (runs conceded/overs bowled); implemented in `calculateNRR.js` |
| How is security handled? | bcrypt passwords, JWT middleware, role-based routes, CORS whitelist |
| What happens on each ball? | Validate → update innings → save Ball → career stats → socket emit |
| Difference from CricHeroes? | Web-first MERN, recruitment, college leaderboard, open capstone codebase |
| Scalability? | Horizontal API scaling; MongoDB indexes; future Redis cache |
| What is not done? | Undo ball, full auction UI, follow feed UI, automated tests, production deploy |
| Database choice? | Embedded innings for O(1) scorecard read; Ball collection for audit trail |

---

## Backup plan if live demo fails

1. Show **screenshots** from appendix checklist.
2. Walk through **Swagger** endpoints interactively.
3. Show **seeded MongoDB** documents in Compass.
4. Play **screen recording** (record demo beforehand).

---

## Time breakdown

| Section | Duration |
|---------|----------|
| Introduction slides | 3 min |
| Auth + dashboard | 2 min |
| Tournament + teams | 2 min |
| **Live scoring demo** | 5 min |
| Community + analytics | 2 min |
| Technical + conclusion | 2 min |
| **Total** | **~16 min** (trim feed if short on time) |

---

*Good luck with your viva!*
