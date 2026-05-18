import asyncHandler from 'express-async-handler';
import Post from '../models/Post.js';

export const createPost = asyncHandler(async (req, res) => {
  const post = await Post.create({ ...req.body, author: req.user._id });
  res.status(201).json({ success: true, post });
});

export const getPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find()
    .populate('author', 'name profileImage role verificationBadges')
    .sort('-createdAt')
    .limit(50);
  res.json({ success: true, posts });
});

export const getFeed = asyncHandler(async (req, res) => {
  const user = req.user;
  const followingIds = [...user.following, user._id];
  const posts = await Post.find({
    $or: [
      { author: { $in: followingIds } },
      { team: { $in: user.followingTeams || [] } },
    ],
  })
    .populate('author', 'name profileImage')
    .sort('-createdAt')
    .limit(30);
  res.json({ success: true, posts });
});

export const likePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  const uid = req.user._id.toString();
  const idx = post.likes.findIndex((id) => id.toString() === uid);
  if (idx >= 0) post.likes.splice(idx, 1);
  else post.likes.push(req.user._id);
  await post.save();
  res.json({ success: true, likes: post.likes.length });
});

export const commentPost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.comments.push({ user: req.user._id, text: req.body.text });
  await post.save();
  res.json({ success: true, comments: post.comments });
});
