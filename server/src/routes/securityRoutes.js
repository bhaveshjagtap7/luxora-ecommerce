import express from 'express';
import { getSecurityLogs, setup2FA, verify2FA, revokeSession } from '../controllers/securityController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/logs', authorize('ADMIN', 'SUPER_ADMIN'), getSecurityLogs);
router.post('/2fa/setup', setup2FA);
router.post('/2fa/verify', verify2FA);
router.delete('/session/:sessionId', revokeSession);

export default router;
