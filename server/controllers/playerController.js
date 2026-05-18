import asyncHandler from 'express-async-handler';
import PlayerProfile from '../models/PlayerProfile.js';
import User from '../models/User.js';

export const getPlayers = asyncHandler(async (req, res) => {
  const players = await PlayerProfile.find()
    .populate('user', 'name email profileImage verificationBadges college')
    .sort('-career.runs');
  res.json({ success: true, players });
});

export const getPlayer = asyncHandler(async (req, res) => {
  const player = await PlayerProfile.findById(req.params.id)
    .populate('user', 'name email profileImage verificationBadges college bio')
    .populate('teams', 'name logo jerseyColor');
  if (!player) {
    res.status(404);
    throw new Error('Player not found');
  }
  res.json({ success: true, player });
});

export const updateMyProfile = asyncHandler(async (req, res) => {
  let profile = await PlayerProfile.findOne({ user: req.user._id });
  if (!profile) profile = await PlayerProfile.create({ user: req.user._id });
  Object.assign(profile, req.body);
  await profile.save();
  res.json({ success: true, profile });
});

export const verifyPlayer = asyncHandler(async (req, res) => {
  const { badgeType } = req.body;
  const player = await PlayerProfile.findById(req.params.id).populate('user');
  if (!player) {
    res.status(404);
    throw new Error('Player not found');
  }
  player.isVerified = true;
  await player.save();
  const user = await User.findById(player.user._id);
  user.verificationBadges.push({
    type: badgeType || 'college_player',
    grantedBy: req.user._id,
  });
  await user.save();
  res.json({ success: true, player, user });
});

export const getLeaderboard = asyncHandler(async (req, res) => {
  const sortBy = req.query.sort === 'wickets' ? '-career.wickets' : '-career.runs';
  const players = await PlayerProfile.find()
    .populate('user', 'name college profileImage verificationBadges')
    .sort(sortBy)
    .limit(20);
  res.json({ success: true, players });
});
