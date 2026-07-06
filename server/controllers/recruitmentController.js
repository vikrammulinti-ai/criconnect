import asyncHandler from 'express-async-handler';
import Recruitment from '../models/Recruitment.js';
import Notification from '../models/Notification.js';
import { idStr } from '../utils/id.js';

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

export const getRecruitment = asyncHandler(async (req, res) => {
  const post = await Recruitment.findById(req.params.id)
    .populate('postedBy', 'name email college')
    .populate('team', 'name logo jerseyColor')
    .populate('applications.applicant', 'name email college role')
    .populate({ path: 'applications.playerProfile', populate: { path: 'user', select: 'name' } });
  if (!post) {
    res.status(404);
    throw new Error('Recruitment post not found');
  }
  res.json({ success: true, post });
});

export const applyRecruitment = asyncHandler(async (req, res) => {
  if (!['player', 'scorer', 'organizer', 'admin'].includes(req.user.role)) {
    res.status(403);
    throw new Error('Only players can apply. Register or sign in with a player account.');
  }
  const post = await Recruitment.findById(req.params.id);
  if (!post) {
    res.status(404);
    throw new Error('Recruitment post not found');
  }
  if (post.status !== 'open') {
    res.status(400);
    throw new Error('This opening is closed');
  }
  const already = post.applications.some((a) => a.applicant?.toString() === req.user._id.toString());
  if (already) {
    res.status(400);
    throw new Error('You have already applied');
  }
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

export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { applicationId, status } = req.body;
  const post = await Recruitment.findById(req.params.id);
  if (!post) {
    res.status(404);
    throw new Error('Recruitment post not found');
  }
  if (idStr(post.postedBy) !== idStr(req.user._id) && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to manage applications');
  }
  const app = post.applications.id(applicationId);
  if (!app) {
    res.status(404);
    throw new Error('Application not found');
  }
  app.status = status;
  await post.save();
  await Notification.create({
    user: app.applicant,
    type: 'recruitment_update',
    title: 'Application update',
    message: `Your application for "${post.title}" was ${status}`,
    link: `/recruitment/${post._id}`,
  });
  res.json({ success: true, post });
});
