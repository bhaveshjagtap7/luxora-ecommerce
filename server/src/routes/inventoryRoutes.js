import express from 'express';
import {
  getInventoryOverview,
  createStockTransfer,
  createSupplier,
  createPurchaseOrder
} from '../controllers/inventoryController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('ADMIN', 'MANAGER', 'INVENTORY_MANAGER', 'SUPER_ADMIN'));

router.get('/overview', getInventoryOverview);
router.post('/transfer', createStockTransfer);
router.post('/supplier', createSupplier);
router.post('/purchase-order', createPurchaseOrder);

export default router;
