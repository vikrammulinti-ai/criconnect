# 3. User Personas & Use Cases

## 3.1 Actors

| Actor | Description | System role |
|-------|-------------|-------------|
| **Admin** | Platform super-user | `admin` |
| **Organizer** | Runs tournaments, recruits players | `organizer` |
| **Scorer** | Records ball-by-ball data | `scorer` |
| **Player** | Has profile, stats, applies to jobs | `player` |
| **Viewer** | Watches scores, follows feed | `viewer` |
| **System** | Automated stats, notifications, sockets | — |

## 3.2 User Personas

### Persona 1 — Arjun (Tournament Organizer)

- **Age:** 22 | **Role:** College fest sports secretary
- **Goals:** Run a 16-team T20 inter-college cup without Excel errors
- **Frustrations:** Last year NRR was wrong; scorers sent screenshots on WhatsApp
- **Uses:** Create tournament → register teams → schedule matches → view points table → post recruitment

### Persona 2 — Priya (Live Scorer)

- **Age:** 20 | **Role:** Volunteer scorer
- **Goals:** Score quickly on laptop during match; avoid math mistakes
- **Frustrations:** Paper scorebook; crowd asking "what's the score?"
- **Uses:** Start match (toss + lineup) → live scoring panel → end innings → complete match

### Persona 3 — Rahul (College Player)

- **Age:** 21 | **Role:** All-rounder, IIT Delhi
- **Goals:** Build stats portfolio; get picked for corporate cup teams
- **Frustrations:** No verified record of gully tournament performances
- **Uses:** Register as player → edit profile → view career stats → apply to recruitment posts

### Persona 4 — Sneha (Viewer / Fan)

- **Age:** 19 | **Role:** Student, follows college team
- **Goals:** Watch live score without being at ground
- **Frustrations:** Refreshing Instagram stories for score updates
- **Uses:** Home page live matches → match details → commentary feed

### Persona 5 — Coach Vikram (Organizer + Verifier)

- **Age:** 35 | **Role:** College coach
- **Goals:** Verify players, manage squad, analytics
- **Uses:** Team management → add players → dashboard analytics → college leaderboard

## 3.3 Use Case Diagram (UML)

```mermaid
flowchart TB
    subgraph Actors
        O[Organizer]
        S[Scorer]
        P[Player]
        V[Viewer]
    end

    subgraph CricConnect
        UC1[Register / Login]
        UC2[Manage Tournaments]
        UC3[Schedule Matches]
        UC4[Live Score Match]
        UC5[View Live Scorecard]
        UC6[Manage Player Profile]
        UC7[Apply to Recruitment]
        UC8[Post on Social Feed]
        UC9[View Analytics]
        UC10[Run Auction]
    end

    O --> UC1
    O --> UC2
    O --> UC3
    O --> UC7
    O --> UC9
    O --> UC10
    S --> UC1
    S --> UC4
    P --> UC1
    P --> UC6
    P --> UC7
    P --> UC8
    V --> UC1
    V --> UC5
    V --> UC8
```

## 3.4 Detailed Use Cases

### UC-01: User Registration & Login

| Field | Value |
|-------|-------|
| **Actor** | All users |
| **Precondition** | Valid email not already registered |
| **Main flow** | 1. User opens Register → 2. Enters name, email, password, role → 3. System creates account + JWT → 4. Redirect to Dashboard |
| **Postcondition** | User authenticated; role stored |
| **API** | `POST /api/auth/register`, `POST /api/auth/login` |

### UC-02: Create Tournament

| Field | Value |
|-------|-------|
| **Actor** | Organizer, Admin |
| **Precondition** | Logged in with organizer role |
| **Main flow** | 1. Navigate to Create Tournament → 2. Enter name, venue, format, overs → 3. Submit → 4. Tournament created in `draft` status |
| **Postcondition** | Tournament visible in list |
| **API** | `POST /api/tournaments` |

### UC-03: Schedule Match

| Field | Value |
|-------|-------|
| **Actor** | Organizer, Scorer |
| **Precondition** | At least two teams exist |
| **Main flow** | 1. Select Team A, Team B, venue, overs → 2. Optional tournament link → 3. Match created as `scheduled` → 4. QR code generated |
| **Postcondition** | Match appears in fixtures; redirect to Start Match |
| **API** | `POST /api/matches` |

### UC-04: Live Ball-by-Ball Scoring

| Field | Value |
|-------|-------|
| **Actor** | Scorer |
| **Precondition** | Match status = `live`; lineup set |
| **Main flow** | 1. Open scoring panel → 2. Tap runs/extras/wicket → 3. System updates innings, Ball record, commentary → 4. Socket emits `score:update` |
| **Alternate** | End innings → second innings → complete match |
| **API** | `POST /api/scoring/:id/ball`, `end-innings`, `complete` |

### UC-05: Watch Live Match (Spectator)

| Field | Value |
|-------|-------|
| **Actor** | Viewer (any user) |
| **Precondition** | Match status = `live` |
| **Main flow** | 1. Open Match Details → 2. Join socket room → 3. Scoreboard + commentary update in real time |
| **Postcondition** | No write access |
| **Socket** | `join:match`, `score:update` |

### UC-06: Player Applies to Recruitment

| Field | Value |
|-------|-------|
| **Actor** | Player |
| **Precondition** | Open recruitment post exists |
| **Main flow** | 1. Browse recruitment → 2. Click Apply → 3. Application stored → 4. Organizer notified |
| **API** | `POST /api/recruitment/:id/apply` |

### UC-07: View Points Table & NRR

| Field | Value |
|-------|-------|
| **Actor** | Organizer, Viewer |
| **Precondition** | Tournament has completed matches |
| **Main flow** | 1. Open Tournament Details → 2. Points table sorted by points, NRR |
| **API** | `GET /api/tournaments/:id/points-table` |

### UC-08: Organizer Analytics Dashboard

| Field | Value |
|-------|-------|
| **Actor** | Organizer, Admin |
| **Precondition** | Logged in |
| **Main flow** | 1. Open Dashboard → 2. View user/team/tournament counts, live matches chart |
| **API** | `GET /api/analytics/dashboard` |

## 3.5 Use Case Priority

| Priority | Use cases |
|----------|-----------|
| **P0 (Must)** | UC-01, UC-03, UC-04, UC-05, UC-07 |
| **P1 (Should)** | UC-02, UC-06, UC-08 |
| **P2 (Could)** | Auction, follow feed, highlights |
