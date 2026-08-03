import express from 'express';
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getBrands,
  getCollections,
} from '../controllers/categoryController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/categories', getCategories);
router.post('/categories', protect, authorize('ADMIN', 'MANAGER'), createCategory);
router.put('/categories/:id', protect, authorize('ADMIN', 'MANAGER'), updateCategory);
router.delete('/categories/:id', protect, authorize('ADMIN', 'MANAGER'), deleteCategory);

router.get('/brands', getBrands);
router.get('/collections', getCollections);

export default router;
