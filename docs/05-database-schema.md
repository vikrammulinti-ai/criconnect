# 5. Database Schema & ER Model

## 5.1 Database Choice

**MongoDB** is used because cricket match data (innings, ball-by-ball events, nested scorecards) maps naturally to flexible documents. High write volume during live scoring favors document updates over heavy relational joins.

## 5.2 Entity-Relationship Diagram

```mermaid
erDiagram
    User ||--o| PlayerProfile : has
    User ||--o{ Team : owns
    User ||--o{ Tournament : organizes
    User ||--o{ Post : authors
    User ||--o{ Notification : receives
    User }o--o{ User : follows

    Team ||--o{ PlayerProfile : contains
    Team }o--o{ Tournament : registered_in
    Team ||--o{ Match : teamA_teamB

    Tournament ||--o{ Match : includes
    Tournament ||--o| Auction : has

    Match ||--o{ Ball : contains
    Match }o--|| Team : winner

    PlayerProfile }o--o{ Team : teams

    Recruitment ||--o{ User : applications
    Recruitment }o--|| User : postedBy

    Auction ||--o{ PlayerProfile : lots

    User {
        ObjectId _id
        string name
        string email
        string role
        string college
    }

    PlayerProfile {
        ObjectId _id
        ObjectId user
        string playingRole
        object career
        boolean isVerified
    }

    Team {
        ObjectId _id
        string name
        ObjectId owner
        array players
        object record
    }

    Tournament {
        ObjectId _id
        string name
        string format
        array pointsTable
    }

    Match {
        ObjectId _id
        string status
        array innings
        ObjectId striker
    }

    Ball {
        ObjectId _id
        ObjectId match
        number runs
        boolean isWicket
    }
```

## 5.3 Collections Summary

| Collection | Model file | Primary purpose |
|------------|------------|-----------------|
| `users` | `User.js` | Accounts, roles, follow graph |
| `playerprofiles` | `PlayerProfile.js` | Career stats, playing role |
| `teams` | `Team.js` | Squads, records, branding |
| `tournaments` | `Tournament.js` | Leagues, points table |
| `matches` | `Match.js` | Fixtures, innings, live state |
| `balls` | `Ball.js` | Ball-by-ball event log |
| `posts` | `Post.js` | Social feed |
| `recruitments` | `Recruitment.js` | Job posts + applications |
| `notifications` | `Notification.js` | In-app alerts |
| `auctions` | `Auction.js` | IPL-style bidding |
| `highlights` | `Highlight.js` | Video clip metadata |

## 5.4 Key Relationships

### User ↔ PlayerProfile (1 : 0..1)

- Every `player` role user may have one `PlayerProfile` linked via `user` field.
- Profile holds `career` sub-document (runs, wickets, etc.).

### Team ↔ PlayerProfile (M : N)

- `Team.players[]` — array of player profile IDs.
- `PlayerProfile.teams[]` — reverse reference (synced on add-player).

### Tournament ↔ Team (M : N)

- `Tournament.teams[]` — registered teams.
- `Tournament.pointsTable[]` — embedded standings per team.

### Match ↔ Ball (1 : N)

- Each ball event stored separately for commentary history and audit.
- Match document holds aggregated innings state for fast reads.

### Match innings (embedded)

```javascript
innings: [{
  team, runs, wickets, overs, balls,
  extras: { wides, noBalls, byes, legByes },
  batters: [{ player, runs, balls, fours, sixes, isOut }],
  bowlers: [{ player, overs, runs, wickets }],
  isCompleted
}]
```

## 5.5 Indexes

| Collection | Index | Reason |
|------------|-------|--------|
| `users` | `email` (unique) | Login lookup |
| `balls` | `{ match: 1, createdAt: -1 }` | Commentary feed |
| `balls` | `match` | Scorecard queries |

## 5.6 Sample Documents

### User (organizer)

```json
{
  "name": "Demo Organizer",
  "email": "organizer@criconnect.com",
  "role": "organizer",
  "college": "CricConnect University",
  "following": [],
  "followingTeams": []
}
```

### Match (live)

```json
{
  "teamA": "ObjectId(...)",
  "teamB": "ObjectId(...)",
  "status": "live",
  "oversLimit": 20,
  "currentInningsIndex": 0,
  "innings": [{
    "team": "ObjectId(...)",
    "runs": 87,
    "wickets": 2,
    "overs": 10,
    "balls": 3
  }],
  "striker": "ObjectId(...)",
  "nonStriker": "ObjectId(...)",
  "currentBowler": "ObjectId(...)"
}
```

## 5.7 Data Integrity Rules

1. A match requires two distinct teams (`teamA` ≠ `teamB`).
2. Scoring only allowed when `status === 'live'`.
3. Points table updated only when match has `winner` and `tournament`.
4. Password never returned from API (`select: false`).
5. Player profile created on first `PUT /players/me` if missing.

## 5.8 Future Schema Extensions

- `MatchSnapshot` collection for undo-last-ball
- `Comment` as separate collection if feed scales
- `MediaAsset` linked to Cloudinary URLs
