import { Router } from 'express';
import { createAuction, getAuction, placeBid } from '../controllers/auctionController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/:id', getAuction);
router.post('/', protect, authorize('admin', 'organizer'), createAuction);
router.post('/:id/bid', protect, authorize('admin', 'organizer'), placeBid);
export default router;
