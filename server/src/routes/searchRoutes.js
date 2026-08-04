import express from 'express';
import { advancedSearch } from '../controllers/searchController.js';

const router = express.Router();

router.get('/advanced', advancedSearch);

export default router;
