import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import PlayerProfile from '../models/PlayerProfile.js';
import generateToken from '../utils/generateToken.js';
import { validateLoginInput, validateRegisterInput, ALLOWED_REGISTER_ROLES } from '../utils/authValidation.js';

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
  const errors = validateRegisterInput({ name, email, password, role });
  if (errors.length) {
    res.status(400);
    throw new Error(errors.join('. '));
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (await User.findOne({ email: normalizedEmail })) {
    res.status(400);
    throw new Error('An account with this email already exists');
  }

  const safeRole = ALLOWED_REGISTER_ROLES.includes(role) ? role : 'viewer';
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password,
    role: safeRole,
    college: college?.trim() || undefined,
  });

  if (['player', 'scorer'].includes(user.role)) {
    await PlayerProfile.findOneAndUpdate(
      { user: user._id },
      { user: user._id },
      { upsert: true, new: true }
    );
  }

  sendUser(res, user);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const errors = validateLoginInput({ email, password });
  if (errors.length) {
    res.status(400);
    throw new Error(errors.join('. '));
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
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

export const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    res.status(400);
    throw new Error('Current and new password are required');
  }
  if (newPassword.length < 6) {
    res.status(400);
    throw new Error('New password must be at least 6 characters');
  }

  const user = await User.findById(req.user._id).select('+password');
  if (!(await user.matchPassword(currentPassword))) {
    res.status(401);
    throw new Error('Current password is incorrect');
  }

  user.password = newPassword;
  await user.save();
  sendUser(res, user);
});
