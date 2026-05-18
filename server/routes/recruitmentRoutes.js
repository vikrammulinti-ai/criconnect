import { Router } from 'express';
import { createRecruitment, getRecruitments, applyRecruitment } from '../controllers/recruitmentController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', getRecruitments);
router.post('/', protect, authorize('admin', 'organizer'), createRecruitment);
router.post('/:id/apply', protect, applyRecruitment);
export default router;
