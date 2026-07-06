import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = asyncHandler(async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    res.status(401);
    throw new Error('Not authorized — please sign in');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      res.status(401);
      throw new Error('User no longer exists — please sign in again');
    }
    next();
  } catch (err) {
    res.status(401);
    if (err.name === 'TokenExpiredError') {
      throw new Error('Session expired — please sign in again');
    }
    if (err.name === 'JsonWebTokenError') {
      throw new Error('Invalid session — please sign in again');
    }
    throw err;
  }
});

export const authorize =
  (...roles) =>
  (req, res, next) => {
    if (!req.user) {
      res.status(401);
      throw new Error('Not authorized — please sign in');
    }
    if (!roles.includes(req.user.role)) {
      res.status(403);
      throw new Error(`Access denied — ${req.user.role} role cannot perform this action`);
    }
    next();
  };
