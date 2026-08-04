import express from 'express';
import { getRoles, createRole, updateRole } from '../controllers/roleController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('ADMIN', 'SUPER_ADMIN'));

router.get('/', getRoles);
router.post('/', createRole);
router.put('/:id', updateRole);

export default router;
