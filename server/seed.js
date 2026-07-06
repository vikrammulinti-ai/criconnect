import 'dotenv/config';
import connectDB from './config/db.js';
import User from './models/User.js';
import PlayerProfile from './models/PlayerProfile.js';
import Team from './models/Team.js';
import Tournament from './models/Tournament.js';
import Match from './models/Match.js';
import Auction from './models/Auction.js';

const seed = async () => {
  await connectDB();
  await Promise.all([
    User.deleteMany(),
    PlayerProfile.deleteMany(),
    Team.deleteMany(),
    Tournament.deleteMany(),
    Match.deleteMany(),
    Auction.deleteMany(),
  ]);

  const organizer = await User.create({
    name: 'Demo Organizer',
    email: 'organizer@criconnect.com',
    password: 'demo123',
    role: 'organizer',
    college: 'Demo University',
  });

  await User.create({
    name: 'Demo Scorer',
    email: 'scorer@criconnect.com',
    password: 'demo123',
    role: 'scorer',
  });

  const players = await Promise.all(
    [
      ['Rohit Sharma', 'batsman'],
      ['Virat Kohli', 'batsman'],
      ['Jasprit Bumrah', 'bowler'],
      ['MS Dhoni', 'wicket-keeper'],
      ['Hardik Pandya', 'all-rounder'],
      ['Rahul Dravid', 'batsman'],
      ['Yuvraj Singh', 'all-rounder'],
      ['Bhuvneshwar Kumar', 'bowler'],
    ].map(async ([name, role], i) => {
      const u = await User.create({
        name,
        email: `player${i + 1}@criconnect.com`,
        password: 'demo123',
        role: 'player',
        college: 'Demo University',
      });
      const p = await PlayerProfile.create({
        user: u._id,
        playingRole: role,
        career: {
          matches: 10 + i,
          runs: 200 + i * 45,
          wickets: role === 'bowler' ? 15 + i : 2,
          ballsFaced: 150 + i * 20,
          innings: 8 + i,
        },
        isVerified: i < 4,
      });
      return p;
    })
  );

  const titans = await Team.create({
    name: 'Campus Titans',
    college: 'Demo University',
    jerseyColor: '#10b981',
    owner: organizer._id,
    players: players.slice(0, 4).map((p) => p._id),
    record: { wins: 5, losses: 2 },
  });

  const warriors = await Team.create({
    name: 'Super Warriors',
    college: 'Demo University',
    jerseyColor: '#3b82f6',
    owner: organizer._id,
    players: players.slice(4, 8).map((p) => p._id),
    record: { wins: 4, losses: 3 },
  });

  for (const p of players.slice(0, 4)) {
    p.teams = [titans._id];
    await p.save();
  }
  for (const p of players.slice(4, 8)) {
    p.teams = [warriors._id];
    await p.save();
  }

  const tournament = await Tournament.create({
    name: 'Inter-College T20 Cup 2026',
    organizer: organizer._id,
    teams: [titans._id, warriors._id],
    venue: 'University Ground',
    college: 'Demo University',
    format: 'T20',
    oversPerInnings: 20,
    status: 'live',
    pointsTable: [
      { team: titans._id, played: 1, won: 1, points: 2, nrr: 0.5 },
      { team: warriors._id, played: 1, won: 0, lost: 1, points: 0, nrr: -0.5 },
    ],
    orangeCapHolder: players[1]._id,
    purpleCapHolder: players[2]._id,
  });

  titans.tournaments.push(tournament._id);
  warriors.tournaments.push(tournament._id);
  await titans.save();
  await warriors.save();

  await Match.create({
    tournament: tournament._id,
    teamA: titans._id,
    teamB: warriors._id,
    venue: 'University Ground',
    scheduledAt: new Date(),
    oversLimit: 20,
    status: 'scheduled',
  });

  await Auction.create({
    tournament: tournament._id,
    name: `${tournament.name} Player Auction`,
    status: 'live',
    teamPurses: [
      { team: titans._id, purse: 100000, spent: 0 },
      { team: warriors._id, purse: 100000, spent: 0 },
    ],
    lots: players.slice(0, 6).map((p) => ({
      player: p._id,
      basePrice: p.auctionBasePrice || 1000,
      currentBid: 0,
      status: 'pending',
    })),
  });

  console.log('Seed complete.');
  console.log('Login: organizer@criconnect.com / demo123');
  console.log('       scorer@criconnect.com / demo123');
  process.exit(0);
};

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
