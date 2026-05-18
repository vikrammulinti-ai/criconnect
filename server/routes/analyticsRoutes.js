import { Router } from 'express';
import {
  getDashboardStats,
  getTournamentAnalytics,
  getCollegeLeaderboard,
} from '../controllers/analyticsController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/dashboard', protect, authorize('admin', 'organizer'), getDashboardStats);
router.get('/tournament/:id', getTournamentAnalytics);
router.get('/colleges', getCollegeLeaderboard);
export default router;
