import express from 'express';
import {
  getInventoryOverview,
  createStockTransfer,
  createSupplier,
  createPurchaseOrder,
  generateSKUCode
} from '../controllers/inventoryController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('ADMIN', 'MANAGER', 'INVENTORY_MANAGER', 'SUPER_ADMIN'));

router.get('/overview', getInventoryOverview);
router.post('/transfer', createStockTransfer);
router.post('/supplier', createSupplier);
router.post('/purchase-order', createPurchaseOrder);
router.get('/sku-generator', generateSKUCode);

export default router;
