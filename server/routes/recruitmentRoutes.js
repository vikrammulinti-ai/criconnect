import { Router } from 'express';
import {
  createRecruitment,
  getRecruitments,
  getRecruitment,
  applyRecruitment,
  updateApplicationStatus,
} from '../controllers/recruitmentController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', getRecruitments);
router.get('/:id', getRecruitment);
router.post('/', protect, authorize('admin', 'organizer'), createRecruitment);
router.post('/:id/apply', protect, applyRecruitment);
router.put('/:id/applications', protect, authorize('admin', 'organizer'), updateApplicationStatus);

export default router;
