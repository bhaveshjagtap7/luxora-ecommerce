import express from 'express';
import { getDashboardAnalytics } from '../controllers/analyticsController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/dashboard', protect, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), getDashboardAnalytics);

export default router;
