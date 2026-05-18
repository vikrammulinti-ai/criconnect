import asyncHandler from 'express-async-handler';
import Tournament from '../models/Tournament.js';
import generateQRDataUrl from '../utils/generateQRCode.js';

export const createTournament = asyncHandler(async (req, res) => {
  const tournament = await Tournament.create({
    ...req.body,
    organizer: req.user._id,
  });
  tournament.qrCode = await generateQRDataUrl({ type: 'tournament', id: tournament._id });
  await tournament.save();
  res.status(201).json({ success: true, tournament });
});

export const getTournaments = asyncHandler(async (req, res) => {
  const filter = req.query.status ? { status: req.query.status } : {};
  const tournaments = await Tournament.find(filter)
    .populate('organizer', 'name')
    .populate('teams', 'name logo')
    .sort('-createdAt');
  res.json({ success: true, tournaments });
});

export const getTournament = asyncHandler(async (req, res) => {
  const tournament = await Tournament.findById(req.params.id)
    .populate('organizer', 'name email')
    .populate('teams', 'name logo jerseyColor record')
    .populate({ path: 'orangeCapHolder purpleCapHolder', populate: { path: 'user', select: 'name' } })
    .populate('matches');
  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }
  res.json({ success: true, tournament });
});

export const addTeamToTournament = asyncHandler(async (req, res) => {
  const { teamId } = req.body;
  const tournament = await Tournament.findById(req.params.id);
  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }
  const already = tournament.teams.some((t) => t.toString() === teamId.toString());
  if (!already) tournament.teams.push(teamId);
  const hasRow = tournament.pointsTable.some((row) => row.team.toString() === teamId.toString());
  if (!hasRow) tournament.pointsTable.push({ team: teamId });
  await tournament.save();
  res.json({ success: true, tournament });
});

export const getPointsTable = asyncHandler(async (req, res) => {
  const tournament = await Tournament.findById(req.params.id).populate('pointsTable.team', 'name logo');
  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }
  res.json({ success: true, pointsTable: tournament.pointsTable });
});
