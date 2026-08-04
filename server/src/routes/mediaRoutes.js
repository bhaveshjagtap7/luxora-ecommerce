import express from 'express';
import {
  getMediaFilesAndFolders,
  createFolder,
  uploadMediaFile,
  deleteMediaFile,
  renameMediaFile
} from '../controllers/mediaController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('ADMIN', 'MANAGER', 'CONTENT_MANAGER', 'SUPER_ADMIN'));

router.get('/', getMediaFilesAndFolders);
router.post('/folder', createFolder);
router.post('/upload', uploadMediaFile);
router.delete('/file/:id', deleteMediaFile);
router.patch('/file/:id/rename', renameMediaFile);

export default router;
