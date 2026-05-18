import { Router } from 'express';
import {
  createMatch,
  getMatches,
  getMatch,
  startMatch,
  setStreamLink,
} from '../controllers/matchController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', getMatches);
router.get('/:id', getMatch);
router.post('/', protect, authorize('admin', 'organizer', 'scorer'), createMatch);
router.post('/:id/start', protect, authorize('admin', 'organizer', 'scorer'), startMatch);
router.put('/:id/stream', protect, authorize('admin', 'organizer', 'scorer'), setStreamLink);
export default router;
