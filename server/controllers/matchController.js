import asyncHandler from 'express-async-handler';
import Match from '../models/Match.js';
import Tournament from '../models/Tournament.js';
import generateQRDataUrl from '../utils/generateQRCode.js';
import { idStr } from '../utils/id.js';

export const createMatch = asyncHandler(async (req, res) => {
  const match = await Match.create(req.body);
  match.qrCode = await generateQRDataUrl({ type: 'match', id: match._id });
  await match.save();
  if (match.tournament) {
    await Tournament.findByIdAndUpdate(match.tournament, { $push: { matches: match._id } });
  }
  res.status(201).json({ success: true, match });
});

export const getMatches = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.tournament) filter.tournament = req.query.tournament;
  const matches = await Match.find(filter)
    .populate('teamA teamB', 'name logo jerseyColor')
    .populate('tournament', 'name format')
    .sort('-scheduledAt');
  res.json({ success: true, matches });
});

export const getMatch = asyncHandler(async (req, res) => {
  const match = await Match.findById(req.params.id)
    .populate('teamA teamB tournament', 'name logo jerseyColor format')
    .populate({ path: 'striker nonStriker currentBowler playerOfMatch', populate: { path: 'user', select: 'name' } })
    .populate({ path: 'innings.batters.player innings.bowlers.player', populate: { path: 'user', select: 'name' } });
  if (!match) {
    res.status(404);
    throw new Error('Match not found');
  }
  res.json({ success: true, match });
});

export const startMatch = asyncHandler(async (req, res) => {
  const { tossWinner, tossDecision, striker, nonStriker, bowler } = req.body;
  const match = await Match.findById(req.params.id).populate('teamA teamB');
  if (!match) {
    res.status(404);
    throw new Error('Match not found');
  }
  const battingFirst =
    tossDecision === 'bat'
      ? tossWinner
      : idStr(match.teamA) === idStr(tossWinner)
        ? match.teamB._id
        : match.teamA._id;
  match.tossWinner = tossWinner;
  match.tossDecision = tossDecision;
  match.status = 'live';
  match.scorer = req.user._id;
  match.innings = [
    {
      team: battingFirst,
      batters: [],
      bowlers: [],
    },
  ];
  match.striker = striker;
  match.nonStriker = nonStriker;
  match.currentBowler = bowler;
  await match.save();
  res.json({ success: true, match });
});

export const setStreamLink = asyncHandler(async (req, res) => {
  const match = await Match.findByIdAndUpdate(
    req.params.id,
    { liveStreamUrl: req.body.url, streamPlatform: req.body.platform || 'other' },
    { new: true }
  );
  res.json({ success: true, match });
});
