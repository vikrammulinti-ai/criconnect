import asyncHandler from 'express-async-handler';
import Match from '../models/Match.js';
import PlayerProfile from '../models/PlayerProfile.js';
import Team from '../models/Team.js';
import Tournament from '../models/Tournament.js';
import User from '../models/User.js';

export const getDashboardStats = asyncHandler(async (req, res) => {
  const [users, players, teams, tournaments, liveMatches] = await Promise.all([
    User.countDocuments(),
    PlayerProfile.countDocuments(),
    Team.countDocuments(),
    Tournament.countDocuments(),
    Match.countDocuments({ status: 'live' }),
  ]);
  res.json({
    success: true,
    stats: { users, players, teams, tournaments, liveMatches },
  });
});

export const getTournamentAnalytics = asyncHandler(async (req, res) => {
  const tournament = await Tournament.findById(req.params.id).populate('pointsTable.team', 'name');
  const topScorers = await PlayerProfile.find({ teams: { $in: tournament.teams } })
    .populate('user', 'name')
    .sort('-career.runs')
    .limit(10);
  const topWicketTakers = await PlayerProfile.find({ teams: { $in: tournament.teams } })
    .populate('user', 'name')
    .sort('-career.wickets')
    .limit(10);
  res.json({
    success: true,
    pointsTable: tournament.pointsTable,
    topScorers,
    topWicketTakers,
    orangeCap: tournament.orangeCapHolder,
    purpleCap: tournament.purpleCapHolder,
  });
});

export const getCollegeLeaderboard = asyncHandler(async (req, res) => {
  const teams = await Team.find({ college: { $exists: true, $ne: '' } });
  const byCollege = {};
  teams.forEach((t) => {
    if (!byCollege[t.college]) byCollege[t.college] = { college: t.college, wins: 0, teams: 0 };
    byCollege[t.college].wins += t.record.wins;
    byCollege[t.college].teams += 1;
  });
  const leaderboard = Object.values(byCollege).sort((a, b) => b.wins - a.wins);
  res.json({ success: true, leaderboard });
});
