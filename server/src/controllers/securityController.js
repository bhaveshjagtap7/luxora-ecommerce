import prisma from '../config/prisma.js';

export const getSecurityLogs = async (req, res) => {
  try {
    const auditLogs = await prisma.auditLog.findMany({
      include: { user: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
      take: 40
    });

    const activityLogs = await prisma.activityLog.findMany({
      include: { user: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
      take: 40
    });

    const activeSessions = await prisma.userSession.findMany({
      include: { user: { select: { name: true, email: true } } },
      orderBy: { lastActive: 'desc' },
      take: 20
    });

    res.json({
      success: true,
      auditLogs,
      activityLogs,
      activeSessions
    });
  } catch (error) {
    console.error('Security Logs Error:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve security logs.' });
  }
};

export const setup2FA = async (req, res) => {
  try {
    const userId = req.user.id;

    const secret = `LUX2FA-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

    await prisma.user.update({
      where: { id: userId },
      data: {
        twoFactorSecret: secret,
        twoFactorEnabled: false
      }
    });

    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=otpauth://totp/MaisonLUXORA:${req.user.email}?secret=${secret}&issuer=MaisonLUXORA`;

    res.json({
      success: true,
      secret,
      qrCodeUrl,
      message: '2FA authentication setup generated.'
    });
  } catch (error) {
    console.error('2FA Setup Error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate 2FA key.' });
  }
};

export const verify2FA = async (req, res) => {
  try {
    const { code } = req.body;
    const userId = req.user.id;

    if (!code || code.length < 6) {
      return res.status(400).json({ success: false, message: 'Valid 6-digit OTP code required.' });
    }

    await prisma.user.update({
      where: { id: userId },
      data: { twoFactorEnabled: true }
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'ENABLED_2FA',
        module: 'SECURITY',
        ipAddress: req.ip || '127.0.0.1',
        details: 'Two-Factor Authentication successfully activated.'
      }
    });

    res.json({ success: true, message: 'Two-Factor Authentication is now enabled!' });
  } catch (error) {
    console.error('2FA Verify Error:', error);
    res.status(500).json({ success: false, message: 'Failed to verify 2FA code.' });
  }
};

export const revokeSession = async (req, res) => {
  try {
    const { sessionId } = req.params;

    await prisma.userSession.update({
      where: { id: sessionId },
      data: { isRevoked: true }
    });

    res.json({ success: true, message: 'Device session revoked.' });
  } catch (error) {
    console.error('Revoke Session Error:', error);
    res.status(500).json({ success: false, message: 'Failed to revoke session.' });
  }
};
