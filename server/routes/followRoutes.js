import { Router } from 'express';
import { followUser, followTeam, followTournament } from '../controllers/followController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();
router.post('/user/:id', protect, followUser);
router.post('/team/:id', protect, followTeam);
router.post('/tournament/:id', protect, followTournament);
export default router;
