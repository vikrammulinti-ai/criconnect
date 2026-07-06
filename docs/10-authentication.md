# Authentication & Authorization

## Overview

CricConnect uses **JWT (JSON Web Token)** bearer authentication with **role-based access control (RBAC)** on both the API and React routes.

## Roles

| Role | Access |
|------|--------|
| `admin` | Full platform (seed only — not self-registerable) |
| `organizer` | Tournaments, recruitment, analytics, auctions |
| `scorer` | Live scoring, match scheduling |
| `player` | Profile, stats, recruitment applications |
| `viewer` | Browse matches, teams, leaderboards |

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | Public | Create account (roles: viewer, player, scorer, organizer) |
| POST | `/api/auth/login` | Public | Sign in, returns JWT |
| GET | `/api/auth/me` | Bearer JWT | Current user + player profile |
| PUT | `/api/auth/password` | Bearer JWT | Change password |

## Client Flow

1. **Login / Register** → token saved to `localStorage` (`criconnect_user`)
2. **App load** → `AuthBootstrap` calls `GET /auth/me` to validate session
3. **API requests** → Axios attaches `Authorization: Bearer <token>`
4. **401 response** → auto logout + redirect to `/login?session=expired`
5. **Protected routes** → `ProtectedRoute` checks token + optional `roles` array
6. **Guest routes** → `/login` and `/register` redirect if already signed in

## Route Protection (Frontend)

| Route | Roles required |
|-------|----------------|
| `/dashboard`, `/notifications`, `/teams/new`, `/feed` | Any authenticated user |
| `/profile` | player, scorer, organizer, admin |
| `/matches/new`, `/matches/:id/start`, `/matches/:id/score` | scorer, organizer, admin |
| `/tournaments/new`, `/recruitment/new` | organizer, admin |
| `/unauthorized` | Authenticated (shown when role denied) |

## Backend Middleware

```javascript
protect          // Requires valid JWT
authorize(...roles)  // Requires req.user.role in allowed list
```

Applied on all mutating routes (create match, score ball, post recruitment, etc.).

## Security Measures

- Passwords hashed with **bcrypt** (cost 10)
- JWT expires in **30 days**
- `admin` role blocked from public registration
- Email normalized to lowercase
- Input validation on register/login
- Expired/invalid tokens return clear error messages
- CORS restricted to `CLIENT_URL`

## Environment

```env
JWT_SECRET=your_long_random_secret_here
CLIENT_URL=http://localhost:5173
```

## Demo Accounts (after `npm run seed`)

| Email | Password | Role |
|-------|----------|------|
| organizer@criconnect.com | demo123 | organizer |
| scorer@criconnect.com | demo123 | scorer |
