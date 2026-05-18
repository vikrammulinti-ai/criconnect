import asyncHandler from 'express-async-handler';
import Highlight from '../models/Highlight.js';

export const createHighlight = asyncHandler(async (req, res) => {
  const highlight = await Highlight.create({ ...req.body, uploadedBy: req.user._id });
  res.status(201).json({ success: true, highlight });
});

export const getHighlights = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.match) filter.match = req.query.match;
  if (req.query.team) filter.team = req.query.team;
  const highlights = await Highlight.find(filter)
    .populate('uploadedBy', 'name profileImage')
    .sort('-createdAt');
  res.json({ success: true, highlights });
});
