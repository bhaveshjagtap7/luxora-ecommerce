import express from 'express';
import { getHomepageConfig, updateHomepageSections } from '../controllers/builderController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/config', getHomepageConfig);
router.put('/update', protect, authorize('ADMIN', 'MANAGER', 'CONTENT_MANAGER', 'SUPER_ADMIN'), updateHomepageSections);

export default router;
