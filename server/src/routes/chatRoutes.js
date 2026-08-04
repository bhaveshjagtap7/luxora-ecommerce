import express from 'express';
import { getOrCreateChatRoom, getAdminChatRooms, sendMessage, getRoomMessages } from '../controllers/chatController.js';
import { optionalAuth, protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/room', optionalAuth, getOrCreateChatRoom);
router.get('/admin/rooms', protect, authorize('ADMIN', 'MANAGER', 'SUPPORT_EXECUTIVE', 'SUPER_ADMIN'), getAdminChatRooms);
router.post('/message', optionalAuth, sendMessage);
router.get('/room/:roomId/messages', optionalAuth, getRoomMessages);

export default router;
