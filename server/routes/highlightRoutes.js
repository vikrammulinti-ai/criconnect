import { Router } from 'express';
import { createHighlight, getHighlights } from '../controllers/highlightController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', getHighlights);
router.post('/', protect, createHighlight);
export default router;
