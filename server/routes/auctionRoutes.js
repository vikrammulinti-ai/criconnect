import { Router } from 'express';
import {
  createAuction,
  getAuction,
  getAuctionByTournament,
  setupTournamentAuction,
  placeBid,
  sellLot,
} from '../controllers/auctionController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/tournament/:tournamentId', getAuctionByTournament);
router.post('/tournament/:tournamentId/setup', protect, authorize('admin', 'organizer'), setupTournamentAuction);
router.get('/:id', getAuction);
router.post('/', protect, authorize('admin', 'organizer'), createAuction);
router.post('/:id/bid', protect, authorize('admin', 'organizer'), placeBid);
router.post('/:id/sell', protect, authorize('admin', 'organizer'), sellLot);

export default router;
