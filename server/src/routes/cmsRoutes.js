import express from 'express';
import {
  getPublicCMSData,
  getWebsiteSettings,
  updateWebsiteSettings,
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
  getTestimonials,
  createTestimonial,
  deleteTestimonial
} from '../controllers/cmsController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/public', getPublicCMSData);

// Settings
router.get('/settings', getWebsiteSettings);
router.put('/settings', protect, authorize('ADMIN', 'MANAGER'), updateWebsiteSettings);

// Banners
router.get('/banners', protect, authorize('ADMIN', 'MANAGER'), getBanners);
router.post('/banners', protect, authorize('ADMIN', 'MANAGER'), createBanner);
router.put('/banners/:id', protect, authorize('ADMIN', 'MANAGER'), updateBanner);
router.delete('/banners/:id', protect, authorize('ADMIN', 'MANAGER'), deleteBanner);

// Blogs
router.get('/blogs', protect, authorize('ADMIN', 'MANAGER'), getBlogs);
router.post('/blogs', protect, authorize('ADMIN', 'MANAGER'), createBlog);
router.delete('/blogs/:id', protect, authorize('ADMIN', 'MANAGER'), deleteBlog);

// FAQs
router.get('/faqs', getFAQs);
router.post('/faqs', protect, authorize('ADMIN', 'MANAGER'), createFAQ);
router.delete('/faqs/:id', protect, authorize('ADMIN', 'MANAGER'), deleteFAQ);

// Testimonials
router.get('/testimonials', getTestimonials);
router.post('/testimonials', protect, authorize('ADMIN', 'MANAGER'), createTestimonial);
router.delete('/testimonials/:id', protect, authorize('ADMIN', 'MANAGER'), deleteTestimonial);

export default router;
