import express from 'express';
import {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  addProductReview,
  addProductQuestion,
} from '../controllers/productController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:slug', getProductBySlug);

router.post('/', protect, authorize('ADMIN', 'MANAGER'), createProduct);
router.put('/:id', protect, authorize('ADMIN', 'MANAGER'), updateProduct);
router.delete('/:id', protect, authorize('ADMIN', 'MANAGER'), deleteProduct);

router.post('/:productId/reviews', protect, addProductReview);
router.post('/:productId/questions', protect, addProductQuestion);

export default router;
