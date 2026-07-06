import asyncHandler from 'express-async-handler';
import Recruitment from '../models/Recruitment.js';
import Notification from '../models/Notification.js';

export const createRecruitment = asyncHandler(async (req, res) => {
  const post = await Recruitment.create({ ...req.body, postedBy: req.user._id });
  res.status(201).json({ success: true, post });
});

export const getRecruitments = asyncHandler(async (req, res) => {
  const posts = await Recruitment.find({ status: 'open' })
    .populate('postedBy', 'name')
    .populate('team', 'name logo')
    .sort('-createdAt');
  res.json({ success: true, posts });
});

export const applyRecruitment = asyncHandler(async (req, res) => {
  if (!['player', 'scorer', 'organizer', 'admin'].includes(req.user.role)) {
    res.status(403);
    throw new Error('Only players can apply. Register or sign in with a player account.');
  }
  const post = await Recruitment.findById(req.params.id);
  post.applications.push({
    applicant: req.user._id,
    playerProfile: req.body.playerProfileId,
    message: req.body.message,
  });
  await post.save();
  await Notification.create({
    user: post.postedBy,
    type: 'recruitment_new',
    title: 'New application',
    message: `${req.user.name} applied to your recruitment post`,
    link: `/recruitment/${post._id}`,
  });
  res.json({ success: true, post });
});
