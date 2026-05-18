import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './docs/swagger.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

import authRoutes from './routes/authRoutes.js';
import teamRoutes from './routes/teamRoutes.js';
import playerRoutes from './routes/playerRoutes.js';
import tournamentRoutes from './routes/tournamentRoutes.js';
import matchRoutes from './routes/matchRoutes.js';
import scoringRoutes from './routes/scoringRoutes.js';
import postRoutes from './routes/postRoutes.js';
import recruitmentRoutes from './routes/recruitmentRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import auctionRoutes from './routes/auctionRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import followRoutes from './routes/followRoutes.js';
import highlightRoutes from './routes/highlightRoutes.js';

const app = express();
let ioInstance = null;

export const attachSocketIO = (io) => {
  ioInstance = io;
};

app.use((req, res, next) => {
  req.io = ioInstance;
  next();
});

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'CricConnect API is running' });
});

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/auth', authRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/tournaments', tournamentRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/scoring', scoringRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/recruitment', recruitmentRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/auctions', auctionRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/follow', followRoutes);
app.use('/api/highlights', highlightRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
