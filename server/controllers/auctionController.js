import asyncHandler from 'express-async-handler';
import Auction from '../models/Auction.js';

export const createAuction = asyncHandler(async (req, res) => {
  const auction = await Auction.create(req.body);
  res.status(201).json({ success: true, auction });
});

export const getAuction = asyncHandler(async (req, res) => {
  const auction = await Auction.findById(req.params.id)
    .populate('teamPurses.team', 'name logo')
    .populate({ path: 'lots.player', populate: { path: 'user', select: 'name' } });
  res.json({ success: true, auction });
});

export const placeBid = asyncHandler(async (req, res) => {
  const { lotIndex, teamId, amount } = req.body;
  const auction = await Auction.findById(req.params.id);
  const lot = auction.lots[lotIndex];
  const purse = auction.teamPurses.find((p) => p.team.toString() === teamId);
  if (!lot || !purse || purse.purse - purse.spent < amount) {
    res.status(400);
    throw new Error('Invalid bid');
  }
  lot.currentBid = amount;
  lot.bidHistory.push({ team: teamId, amount });
  lot.status = 'live';
  await auction.save();
  req.io?.to(`auction:${auction._id}`).emit('auction:bid', { lotIndex, amount, teamId });
  res.json({ success: true, auction });
});
