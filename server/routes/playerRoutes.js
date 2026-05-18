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
/** Static segments before /:id so "me" is never captured as an ObjectId */
router.put('/me', protect, updateMyProfile);
router.get('/:id', getPlayer);
router.post('/:id/verify', protect, authorize('admin', 'organizer'), verifyPlayer);
export default router;
