# 1. Problem Statement & Objectives

## 1.1 Background

Cricket is the most followed sport in India, yet **grassroots and college-level cricket** still relies on fragmented tools: WhatsApp groups for fixtures, paper scorebooks for scoring, Excel sheets for points tables, and informal networks for player recruitment. Professional platforms (Cricbuzz, ESPNcricinfo) focus on international and franchise cricket—not on **local organizers** who run college leagues, gully tournaments, and inter-department cups.

Organizers spend hours reconciling scores, calculating Net Run Rate (NRR), updating leaderboards, and coordinating players across multiple disconnected channels. Players lack a **single verified profile** with career statistics. Scorers need a fast, error-resistant ball-by-ball interface. Fans want **live updates** without refreshing a page.

## 1.2 Problem Statement

> There is no unified, affordable, web-based platform that allows college and local cricket communities to **manage tournaments, score matches live, auto-generate statistics, recruit players, and build a social cricket network** in one place.

Current pain points:

| Stakeholder | Pain point |
|-------------|------------|
| **Organizer** | Manual points tables, NRR errors, no central fixture management |
| **Scorer** | Paper/Excel scoring is slow; no real-time sync to spectators |
| **Player** | Stats scattered; no verified profile for recruitment |
| **Viewer / Fan** | No single place to follow local matches live |
| **College admin** | No leaderboard comparing inter-college performance |

## 1.3 Objectives

### Primary objectives

1. **Build a MERN-stack web application** for end-to-end cricket event management.
2. **Enable ball-by-ball live scoring** with automatic commentary and Socket.IO broadcasting.
3. **Auto-calculate cricket statistics** (runs, strike rate, economy, MVP, orange/purple cap, NRR, points table).
4. **Support role-based access** for admin, organizer, scorer, player, and viewer.
5. **Provide community features**: social feed, recruitment marketplace, notifications.
6. **Deliver analytics dashboards** for organizers and college leaderboards.

### Secondary objectives

1. Generate **AI-style match summaries** on match completion.
2. Support **QR codes** for teams, tournaments, and matches (check-in / sharing).
3. Provide **auction module** (API + UI foundation) for squad-building leagues.
4. Document the system for **capstone evaluation** (SRS, architecture, test plan).

## 1.4 Scope

### In scope

- User registration, JWT authentication, role-based routes
- Teams, players, tournaments, matches (CRUD)
- Live scoring, innings management, match completion
- Real-time score updates via WebSockets
- Points table, NRR, career stats, analytics
- Social posts, likes, recruitment posts and applications
- Notifications (in-app API)
- Swagger API documentation
- Responsive React UI

### Out of scope (future work)

- Native mobile apps (iOS/Android)
- Payment gateway for paid tournaments
- DRS / Hawk-Eye integration
- Push notifications (FCM/APNs)
- Full Cloudinary media pipeline (configured, not fully wired)

## 1.5 Success Criteria

| Criterion | Measure |
|-----------|---------|
| Live scoring works end-to-end | Scorer records balls → spectators see updates without refresh |
| Stats accuracy | Points table and player career stats update after match completion |
| Role security | Scorer cannot create tournaments; viewer cannot access scoring panel |
| Usability | Responsive UI on mobile and desktop |
| Deployability | Runs with Node 18+, MongoDB, documented `.env` setup |
| Documentation | Complete SRS, architecture, and demo script for viva |

## 1.6 Target Users

- College cricket clubs and fest organizers
- Local league administrators (gully / society cricket)
- Volunteer scorers and statisticians
- College players seeking visibility and recruitment
- Casual viewers following friends' matches
