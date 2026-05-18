import { Router } from 'express';
import { getNotifications, markRead } from '../controllers/notificationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', protect, getNotifications);
router.put('/read-all', protect, markRead);
export default router;
