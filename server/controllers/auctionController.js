import asyncHandler from 'express-async-handler';
import Auction from '../models/Auction.js';
import Tournament from '../models/Tournament.js';
import PlayerProfile from '../models/PlayerProfile.js';
import { idStr } from '../utils/id.js';

export const createAuction = asyncHandler(async (req, res) => {
  const existing = await Auction.findOne({ tournament: req.body.tournament });
  if (existing) {
    res.status(400);
    throw new Error('Auction already exists for this tournament');
  }
  const auction = await Auction.create(req.body);
  res.status(201).json({ success: true, auction });
});

export const getAuctionByTournament = asyncHandler(async (req, res) => {
  const auction = await Auction.findOne({ tournament: req.params.tournamentId })
    .populate('teamPurses.team', 'name logo jerseyColor')
    .populate({ path: 'lots.player', populate: { path: 'user', select: 'name' } });
  if (!auction) {
    res.status(404);
    throw new Error('No auction found for this tournament');
  }
  res.json({ success: true, auction });
});

export const getAuction = asyncHandler(async (req, res) => {
  const auction = await Auction.findById(req.params.id)
    .populate('teamPurses.team', 'name logo jerseyColor')
    .populate({ path: 'lots.player', populate: { path: 'user', select: 'name' } });
  if (!auction) {
    res.status(404);
    throw new Error('Auction not found');
  }
  res.json({ success: true, auction });
});

export const setupTournamentAuction = asyncHandler(async (req, res) => {
  const tournament = await Tournament.findById(req.params.tournamentId).populate('teams');
  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }

  let auction = await Auction.findOne({ tournament: tournament._id });
  if (auction) {
    res.json({ success: true, auction });
    return;
  }

  const players = await PlayerProfile.find({ teams: { $in: tournament.teams } }).limit(8);
  auction = await Auction.create({
    tournament: tournament._id,
    name: `${tournament.name} Player Auction`,
    status: 'live',
    teamPurses: tournament.teams.map((team) => ({
      team: team._id,
      purse: 100000,
      spent: 0,
    })),
    lots: players.map((p) => ({
      player: p._id,
      basePrice: p.auctionBasePrice || 1000,
      currentBid: 0,
      status: 'pending',
    })),
  });

  res.status(201).json({ success: true, auction });
});

export const placeBid = asyncHandler(async (req, res) => {
  const { lotIndex, teamId, amount } = req.body;
  const auction = await Auction.findById(req.params.id);
  if (!auction) {
    res.status(404);
    throw new Error('Auction not found');
  }
  const lot = auction.lots[lotIndex];
  const purse = auction.teamPurses.find((p) => idStr(p.team) === idStr(teamId));
  if (!lot || !purse) {
    res.status(400);
    throw new Error('Invalid lot or team');
  }
  if (amount < lot.basePrice || amount <= lot.currentBid) {
    res.status(400);
    throw new Error('Bid must exceed current bid and base price');
  }
  if (purse.purse - purse.spent < amount) {
    res.status(400);
    throw new Error('Insufficient purse balance');
  }
  lot.currentBid = amount;
  lot.bidHistory.push({ team: teamId, amount });
  lot.status = 'live';
  await auction.save();
  req.io?.to(`auction:${auction._id}`).emit('auction:bid', { lotIndex, amount, teamId, auction });
  res.json({ success: true, auction });
});

export const sellLot = asyncHandler(async (req, res) => {
  const { lotIndex, teamId } = req.body;
  const auction = await Auction.findById(req.params.id);
  const lot = auction.lots[lotIndex];
  const purse = auction.teamPurses.find((p) => idStr(p.team) === idStr(teamId));
  if (!lot || !purse || lot.currentBid === 0) {
    res.status(400);
    throw new Error('Cannot sell lot — no winning bid');
  }
  purse.spent += lot.currentBid;
  purse.playersWon.push(lot.player);
  lot.soldTo = teamId;
  lot.status = 'sold';
  await auction.save();
  req.io?.to(`auction:${auction._id}`).emit('auction:bid', { lotIndex, sold: true, auction });
  res.json({ success: true, auction });
});
