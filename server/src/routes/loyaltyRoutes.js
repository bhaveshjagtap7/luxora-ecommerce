import express from 'express';
import {
  getCustomerLoyaltyInfo,
  applyGiftCard,
  issueGiftCardAdmin,
  redeemRewardPoints
} from '../controllers/loyaltyController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/info', protect, getCustomerLoyaltyInfo);
router.post('/redeem', protect, redeemRewardPoints);
router.post('/giftcard/apply', applyGiftCard);
router.post('/giftcard/issue', protect, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), issueGiftCardAdmin);

export default router;
