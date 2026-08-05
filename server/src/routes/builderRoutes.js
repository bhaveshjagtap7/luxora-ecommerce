import express from 'express';
import {
  getHomepageConfig,
  updateHomepageSections,
  createSectionBlock,
  duplicateSectionBlock,
  rollbackHomepageConfig
} from '../controllers/builderController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/config', getHomepageConfig);
router.put('/update', protect, authorize('ADMIN', 'MANAGER'), updateHomepageSections);
router.post('/block', protect, authorize('ADMIN', 'MANAGER'), createSectionBlock);
router.post('/block/:id/duplicate', protect, authorize('ADMIN', 'MANAGER'), duplicateSectionBlock);
router.post('/rollback', protect, authorize('ADMIN', 'MANAGER'), rollbackHomepageConfig);

export default router;
