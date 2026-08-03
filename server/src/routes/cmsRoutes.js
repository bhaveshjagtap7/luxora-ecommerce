import express from 'express';
import {
  getPublicCMSData,
  getBanners,
  createBanner,
  updateBanner,
  deleteBanner,
  getBlogs,
  createBlog,
  deleteBlog,
  getFAQs,
  createFAQ,
  deleteFAQ,
} from '../controllers/cmsController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/public', getPublicCMSData);

// Admin CMS routes
router.get('/banners', protect, authorize('ADMIN', 'MANAGER'), getBanners);
router.post('/banners', protect, authorize('ADMIN', 'MANAGER'), createBanner);
router.put('/banners/:id', protect, authorize('ADMIN', 'MANAGER'), updateBanner);
router.delete('/banners/:id', protect, authorize('ADMIN', 'MANAGER'), deleteBanner);

router.get('/blogs', protect, authorize('ADMIN', 'MANAGER'), getBlogs);
router.post('/blogs', protect, authorize('ADMIN', 'MANAGER'), createBlog);
router.delete('/blogs/:id', protect, authorize('ADMIN', 'MANAGER'), deleteBlog);

router.get('/faqs', getFAQs);
router.post('/faqs', protect, authorize('ADMIN', 'MANAGER'), createFAQ);
router.delete('/faqs/:id', protect, authorize('ADMIN', 'MANAGER'), deleteFAQ);

export default router;
