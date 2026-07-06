# 7. UI Screen Mapping (Figma ↔ Implementation)

This document maps **design prototype screens** to **React routes** and **source files** for capstone alignment and viva walkthrough.

## 7.1 Global Layout

| Figma frame | Route | Component |
|-------------|-------|-----------|
| App shell with navbar + footer | `/*` (layout) | `client/src/components/layout/AppLayout.jsx` |
| Navigation bar | All pages | `client/src/components/common/Navbar.jsx` |
| Footer | All pages | `client/src/components/common/Footer.jsx` |
| Loading spinner | Various | `client/src/components/common/Loader.jsx` |

## 7.2 Public & Auth Screens

| # | Figma screen name | Route | Page file | Access |
|---|-------------------|-------|-----------|--------|
| 1 | Landing / Home | `/` | `pages/Home.jsx` | Public |
| 2 | Login | `/login` | `pages/auth/Login.jsx` | Public |
| 3 | Register | `/register` | `pages/auth/Register.jsx` | Public |

**Design notes:** Home uses `mesh-dark` hero, live match cards, feature grid. Login has split layout (hero aside on desktop, demo hint on mobile).

## 7.3 Dashboard & Profile

| # | Figma screen | Route | Page file | Role |
|---|--------------|-------|-----------|------|
| 4 | Control center / Dashboard | `/dashboard` | `pages/Dashboard.jsx` | Authenticated |
| 5 | My player profile | `/profile` | `pages/player/MyProfile.jsx` | Authenticated |
| 6 | Notifications | `/notifications` | `pages/notifications/Notifications.jsx` | Authenticated |

## 7.4 Matches Module

| # | Figma screen | Route | Page file | Role |
|---|--------------|-------|-----------|------|
| 7 | Match list + filters | `/matches` | `pages/matches/Matches.jsx` | Public |
| 8 | Schedule match form | `/matches/new` | `pages/matches/CreateMatch.jsx` | Scorer+ |
| 9 | Match center / live view | `/matches/:id` | `pages/matches/MatchDetails.jsx` | Public |
| 10 | Toss & lineup | `/matches/:id/start` | `pages/matches/StartMatch.jsx` | Scorer+ |
| 11 | Scoring panel | `/matches/:id/score` | `pages/matches/LiveScoring.jsx` | Scorer+ |

**Shared components:**

| Component | File | Used on |
|-----------|------|---------|
| Match card | `components/cards/MatchCard.jsx` | Home, Matches |
| Scoreboard | `components/scoring/ScoreBoard.jsx` | MatchDetails, LiveScoring |
| Ball controls | `components/scoring/BallControls.jsx` | LiveScoring |
| Commentary | `components/scoring/CommentaryBox.jsx` | MatchDetails, LiveScoring |

## 7.5 Teams Module

| # | Figma screen | Route | Page file | Role |
|---|--------------|-------|-----------|------|
| 12 | Team list | `/teams` | `pages/teams/Teams.jsx` | Public |
| 13 | Create team | `/teams/new` | `pages/teams/CreateTeam.jsx` | Auth |
| 14 | Team profile + squad | `/teams/:id` | `pages/teams/TeamDetails.jsx` | Public |

## 7.6 Tournaments Module

| # | Figma screen | Route | Page file | Role |
|---|--------------|-------|-----------|------|
| 15 | Tournament list | `/tournaments` | `pages/tournaments/Tournaments.jsx` | Public |
| 16 | Create tournament | `/tournaments/new` | `pages/tournaments/CreateTournament.jsx` | Organizer |
| 17 | Tournament hub | `/tournaments/:id` | `pages/tournaments/TournamentDetails.jsx` | Public |
| 18 | Auction room | `/tournaments/:id/auction` | `pages/auction/AuctionRoom.jsx` | Public |

## 7.7 Players & Analytics

| # | Figma screen | Route | Page file | Role |
|---|--------------|-------|-----------|------|
| 19 | Player leaderboard | `/players` | `pages/players/Players.jsx` | Public |
| 20 | Player stats card | `/players/:id` | `pages/players/PlayerDetails.jsx` | Public |
| 21 | College rankings | `/colleges` | `pages/analytics/CollegeLeaderboard.jsx` | Public |

## 7.8 Community Module

| # | Figma screen | Route | Page file | Role |
|---|--------------|-------|-----------|------|
| 22 | Social feed | `/feed` | `pages/feed/SocialFeed.jsx` | Public |
| 23 | Recruitment list | `/recruitment` | `pages/recruitment/Recruitment.jsx` | Public |
| 24 | Post opening | `/recruitment/new` | `pages/recruitment/CreateRecruitment.jsx` | Organizer |

## 7.9 Design System (CSS)

| Figma style | CSS class / token | File |
|-------------|-------------------|------|
| Primary button | `.btn-primary` | `client/src/index.css` |
| Secondary button | `.btn-secondary` | `client/src/index.css` |
| Card | `.card`, `.card-hover` | `client/src/index.css` |
| Dark hero mesh | `.mesh-dark` | `client/src/index.css` |
| Display font | `.font-display` (Bebas Neue) | `index.css` + `index.html` |
| Body font | Outfit | `index.html` Google Fonts |
| Live badge | `.badge-live` | `index.css` |
| Section heading | `SectionTitle` component | `components/ui/SectionTitle.jsx` |

## 7.10 Screens Planned in Figma but Not Yet Built

| Planned screen | Suggested route | Status |
|----------------|-----------------|--------|
| Admin panel | `/admin` | Not started |
| Verify player modal | `/players/:id` action | API only |
| Application inbox | `/recruitment/:id/applications` | Not started |
| Live auction bidding | `/tournaments/:id/auction` | Read-only |
| Highlights gallery | `/highlights` | API only |
| Follow feed tab | `/feed?tab=following` | API only |
| 404 page | `*` | Not started |

## 7.11 Figma AI Prompt (Starter)

Use this prompt in Figma AI to generate frames aligned with this project:

```
Design a sports-tech cricket app "CricConnect" with:
- Dark emerald mesh hero landing page
- Match cards with live red pulse badge
- Live scoring panel with large run buttons (0-6, OUT, extras)
- Tournament points table
- Player leaderboard with gold/silver/bronze ranks
- Recruitment cards with apply CTA
- Font: Bebas Neue headlines + Outfit body
- Colors: emerald #10b981, pitch dark #0a1628, gold accents
Mobile-first, 24 screens matching routes in docs/07-ui-screen-mapping.md
```

## 7.12 Route Configuration Reference

All routes are defined in `client/src/App.jsx`. Protected routes use `ProtectedRoute` with optional `roles` array.
