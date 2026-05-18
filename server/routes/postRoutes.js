import { Router } from 'express';
import { createPost, getPosts, getFeed, likePost, commentPost } from '../controllers/postController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', getPosts);
router.get('/feed', protect, getFeed);
router.post('/', protect, createPost);
router.post('/:id/like', protect, likePost);
router.post('/:id/comment', protect, commentPost);
export default router;
