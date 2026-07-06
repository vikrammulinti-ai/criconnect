# 2. Literature Survey & Gap Analysis

## 2.1 Introduction

This survey reviews existing cricket and sports-management platforms to justify the design of **CricConnect** as a unified solution for grassroots and college cricket.

## 2.2 Existing Systems

### 2.2.1 Cricbuzz / ESPNcricinfo

| Aspect | Description |
|--------|-------------|
| **Purpose** | Professional cricket news, live scores, commentary |
| **Strengths** | Excellent UX, real-time data, deep statistics |
| **Limitations** | No user-generated tournaments; no local league management; no scoring tools for amateurs |
| **Relevance** | UI/UX inspiration for live scoreboard and commentary |

### 2.2.2 CricHeroes

| Aspect | Description |
|--------|-------------|
| **Purpose** | Amateur cricket scoring and stats (mobile-first) |
| **Strengths** | Ball-by-ball scoring, player profiles, local tournaments |
| **Limitations** | Mobile-app centric; limited web ecosystem; recruitment and college analytics are basic |
| **Relevance** | Direct competitor for grassroots scoring; CricConnect adds web + MERN + recruitment |

### 2.2.3 Play-Cricket (ECB)

| Aspect | Description |
|--------|-------------|
| **Purpose** | Club cricket management (UK) |
| **Strengths** | Fixtures, results, league tables |
| **Limitations** | Region-specific; not tailored to Indian college leagues |
| **Relevance** | League and fixture management patterns |

### 2.2.4 Generic tools (WhatsApp, Excel, Google Sheets)

| Aspect | Description |
|--------|-------------|
| **Purpose** | Ad-hoc coordination |
| **Strengths** | Zero setup cost, familiar |
| **Limitations** | No live sync, error-prone NRR, no unified player identity, no real-time spectators |
| **Relevance** | Primary problem CricConnect replaces |

### 2.2.5 Social platforms (Instagram, LinkedIn)

| Aspect | Description |
|--------|-------------|
| **Purpose** | Player visibility, informal recruitment |
| **Strengths** | Large audience |
| **Limitations** | No cricket-specific stats, no verified roles, no live match context |
| **Relevance** | Social feed module borrows engagement patterns |

## 2.3 Academic & Technical References

| Topic | Reference approach |
|-------|-------------------|
| REST API design | Fielding, RESTful Web Services principles |
| Real-time web | Socket.IO documentation; WebSocket RFC 6455 |
| JWT auth | RFC 7519; OWASP authentication cheat sheet |
| MERN stack | MongoDB + Express + React + Node.js official docs |
| Sports analytics | Standard cricket metrics (SR, economy, NRR) per ICC playing conditions |

## 2.4 Gap Analysis

| Feature | Cricbuzz | CricHeroes | Excel/WhatsApp | **CricConnect** |
|---------|----------|------------|----------------|-----------------|
| Local tournament creation | ✗ | Partial | ✗ | ✓ |
| Web-based live scoring | ✗ | Partial | ✗ | ✓ |
| Real-time spectator updates | ✓ (pro only) | ✓ | ✗ | ✓ (Socket.IO) |
| Auto NRR & points table | ✗ | Partial | Manual | ✓ |
| Player recruitment marketplace | ✗ | ✗ | ✗ | ✓ |
| College leaderboard | ✗ | ✗ | ✗ | ✓ |
| Role-based access (scorer/organizer) | ✗ | Partial | ✗ | ✓ |
| Auction / squad building | ✗ | ✗ | ✗ | ✓ (API + UI base) |
| Open-source capstone codebase | ✗ | ✗ | ✗ | ✓ |

## 2.5 Justification for CricConnect

CricConnect fills the gap between **professional media apps** and **informal tools** by offering:

1. A **full-stack MERN** implementation suitable for academic demonstration.
2. **Real-time architecture** (Socket.IO) for live scoring—a key differentiator over static spreadsheets.
3. **Multi-role workflow** mirroring real tournament operations.
4. **Extensible modules** (recruitment, auction, analytics) in one codebase.

## 2.6 Conclusion

No single existing free platform combines tournament management, live scoring, auto statistics, recruitment, and college analytics for Indian grassroots cricket. CricConnect is justified as an integrated, web-first alternative built for capstone depth and real-world applicability.
