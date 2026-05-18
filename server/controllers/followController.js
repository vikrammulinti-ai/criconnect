import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import Team from '../models/Team.js';
import Tournament from '../models/Tournament.js';

export const followUser = asyncHandler(async (req, res) => {
  const target = await User.findById(req.params.id);
  if (!target) {
    res.status(404);
    throw new Error('User not found');
  }
  if (!req.user.following.includes(target._id)) {
    req.user.following.push(target._id);
    target.followers.push(req.user._id);
    await req.user.save();
    await target.save();
  }
  res.json({ success: true });
});

export const followTeam = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) {
    res.status(404);
    throw new Error('Team not found');
  }
  if (!req.user.followingTeams.includes(team._id)) {
    req.user.followingTeams.push(team._id);
    await req.user.save();
  }
  res.json({ success: true });
});

export const followTournament = asyncHandler(async (req, res) => {
  const tournament = await Tournament.findById(req.params.id);
  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }
  if (!req.user.followingTournaments.includes(tournament._id)) {
    req.user.followingTournaments.push(tournament._id);
    await req.user.save();
  }
  res.json({ success: true });
});
