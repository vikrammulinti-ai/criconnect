import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import PlayerProfile from '../models/PlayerProfile.js';
import generateToken from '../utils/generateToken.js';

const sendUser = (res, user) => {
  res.json({
    success: true,
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    profileImage: user.profileImage,
    college: user.college,
    verificationBadges: user.verificationBadges,
    token: generateToken(user._id),
  });
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, college } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Name, email and password are required');
  }
  if (await User.findOne({ email })) {
    res.status(400);
    throw new Error('User already exists');
  }
  const user = await User.create({
    name,
    email,
    password,
    role: role || 'viewer',
    college,
  });
  if (['player', 'scorer'].includes(user.role)) {
    await PlayerProfile.create({ user: user._id });
  }
  sendUser(res, user);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password');
  }
  sendUser(res, user);
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate('followers following', 'name profileImage role')
    .select('-password');
  const playerProfile = await PlayerProfile.findOne({ user: req.user._id });
  res.json({ success: true, user, playerProfile });
});
