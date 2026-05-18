import { Router } from 'express';
import {
  recordBall,
  getScorecard,
  getCommentary,
  undoLastBall,
  endInnings,
  completeMatch,
} from '../controllers/scoringController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/:matchId/scorecard', getScorecard);
router.get('/:matchId/commentary', getCommentary);
router.post('/:matchId/ball', protect, authorize('admin', 'organizer', 'scorer'), recordBall);
router.put('/:matchId/undo', protect, authorize('admin', 'organizer', 'scorer'), undoLastBall);
router.post('/:matchId/end-innings', protect, authorize('admin', 'organizer', 'scorer'), endInnings);
router.post('/:matchId/complete', protect, authorize('admin', 'organizer', 'scorer'), completeMatch);
export default router;
