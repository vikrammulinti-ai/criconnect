import asyncHandler from 'express-async-handler';
import Team from '../models/Team.js';
import PlayerProfile from '../models/PlayerProfile.js';
import generateQRDataUrl from '../utils/generateQRCode.js';

export const createTeam = asyncHandler(async (req, res) => {
  const team = await Team.create({ ...req.body, owner: req.user._id });
  team.qrCode = await generateQRDataUrl({ type: 'team', id: team._id });
  await team.save();
  res.status(201).json({ success: true, team });
});

export const getTeams = asyncHandler(async (req, res) => {
  const teams = await Team.find()
    .populate('owner', 'name')
    .populate('captain', 'user')
    .populate({ path: 'captain', populate: { path: 'user', select: 'name' } })
    .sort('-createdAt');
  res.json({ success: true, count: teams.length, teams });
});

export const getTeam = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id)
    .populate('owner', 'name email')
    .populate({ path: 'players', populate: { path: 'user', select: 'name profileImage' } })
    .populate('captain coach');
  if (!team) {
    res.status(404);
    throw new Error('Team not found');
  }
  res.json({ success: true, team });
});

export const updateTeam = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) {
    res.status(404);
    throw new Error('Team not found');
  }
  if (team.owner.toString() !== req.user._id.toString() && !['admin', 'organizer'].includes(req.user.role)) {
    res.status(403);
    throw new Error('Not authorized');
  }
  Object.assign(team, req.body);
  await team.save();
  res.json({ success: true, team });
});

export const addPlayerToTeam = asyncHandler(async (req, res) => {
  const { playerId } = req.body;
  const team = await Team.findById(req.params.id);
  if (!team) {
    res.status(404);
    throw new Error('Team not found');
  }
  const exists = team.players.some((p) => p.toString() === playerId?.toString());
  if (!exists) {
    team.players.push(playerId);
    await team.save();
    const profile = await PlayerProfile.findById(playerId);
    if (profile && !profile.teams.some((t) => t.toString() === team._id.toString())) {
      profile.teams.push(team._id);
      await profile.save();
    }
  }
  res.json({ success: true, team });
});
