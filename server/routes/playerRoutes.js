import { Router } from 'express';
import {
  getPlayers,
  getPlayer,
  updateMyProfile,
  verifyPlayer,
  getLeaderboard,
} from '../controllers/playerController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', getPlayers);
router.get('/leaderboard', getLeaderboard);
router.get('/:id', getPlayer);
router.put('/me', protect, updateMyProfile);
router.post('/:id/verify', protect, authorize('admin', 'organizer'), verifyPlayer);
export default router;
