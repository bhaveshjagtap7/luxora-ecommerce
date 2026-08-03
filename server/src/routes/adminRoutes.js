import express from 'express';
import {
  getAnalyticsSummary,
  getCustomers,
  getSupportTickets,
  updateSupportTicket,
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('ADMIN', 'MANAGER'));

router.get('/analytics', getAnalyticsSummary);
router.get('/customers', getCustomers);
router.get('/tickets', getSupportTickets);
router.put('/tickets/:id', updateSupportTicket);

export default router;
