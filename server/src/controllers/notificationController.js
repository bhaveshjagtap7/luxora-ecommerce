import prisma from '../config/prisma.js';

export const getNotifications = async (req, res) => {
  try {
    const userId = req.user?.id;
    const role = req.user?.role || 'CUSTOMER';

    const whereClause = role === 'ADMIN' || role === 'MANAGER'
      ? { OR: [{ targetRole: 'ADMIN' }, { targetRole: 'ALL' }, { userId }] }
      : { OR: [{ userId }, { targetRole: 'CUSTOMER' }, { targetRole: 'ALL' }] };

    const notifications = await prisma.notification.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      take: 50
    });

    const unreadCount = notifications.filter(n => !n.isRead).length;

    res.json({ success: true, notifications, unreadCount });
  } catch (error) {
    console.error('Notification Error:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve notifications.' });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    if (id === 'all') {
      await prisma.notification.updateMany({
        where: { isRead: false },
        data: { isRead: true }
      });
      return res.json({ success: true, message: 'All notifications marked as read.' });
    }

    await prisma.notification.update({
      where: { id },
      data: { isRead: true }
    });

    res.json({ success: true, message: 'Notification marked as read.' });
  } catch (error) {
    console.error('Mark Read Error:', error);
    res.status(500).json({ success: false, message: 'Failed to update notification.' });
  }
};

export const createNotification = async (req, res) => {
  try {
    const { title, message, type = 'INFO', targetRole = 'ALL', userId, link } = req.body;

    const notification = await prisma.notification.create({
      data: {
        title,
        message,
        type,
        targetRole,
        userId: userId || null,
        link: link || null
      }
    });

    res.status(201).json({ success: true, notification });
  } catch (error) {
    console.error('Create Notification Error:', error);
    res.status(500).json({ success: false, message: 'Failed to create notification.' });
  }
};
