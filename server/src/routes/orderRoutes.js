import express from 'express';
import {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  createReturnRequest,
  validateCoupon,
} from '../controllers/orderController.js';
import { protect, optionalAuth, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', optionalAuth, createOrder);
router.post('/validate-coupon', validateCoupon);
router.get('/my-orders', protect, getUserOrders);
router.get('/details/:id', optionalAuth, getOrderById);

router.post('/return-request', protect, createReturnRequest);

// Admin Routes
router.get('/admin/all', protect, authorize('ADMIN', 'MANAGER'), getAllOrders);
router.put('/admin/status/:id', protect, authorize('ADMIN', 'MANAGER'), updateOrderStatus);

export default router;
