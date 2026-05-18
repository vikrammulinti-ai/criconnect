import { Router } from 'express';
import { createTeam, getTeams, getTeam, updateTeam, addPlayerToTeam } from '../controllers/teamController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', getTeams);
router.get('/:id', getTeam);
router.post('/', protect, createTeam);
router.put('/:id', protect, updateTeam);
router.post('/:id/add-player', protect, authorize('admin', 'organizer', 'player'), addPlayerToTeam);
export default router;
