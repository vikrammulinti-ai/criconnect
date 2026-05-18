import { Router } from 'express';
import {
  createTournament,
  getTournaments,
  getTournament,
  addTeamToTournament,
  getPointsTable,
} from '../controllers/tournamentController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', getTournaments);
router.get('/:id', getTournament);
router.get('/:id/points-table', getPointsTable);
router.post('/', protect, authorize('admin', 'organizer'), createTournament);
router.post('/:id/add-team', protect, authorize('admin', 'organizer'), addTeamToTournament);
export default router;
