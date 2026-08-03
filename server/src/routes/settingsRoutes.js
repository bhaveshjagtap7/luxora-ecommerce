import express from 'express';
import { getSetting, updateSetting } from '../controllers/settingsController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:key', getSetting);
router.put('/:key', protect, authorize('ADMIN', 'MANAGER'), updateSetting);

export default router;
