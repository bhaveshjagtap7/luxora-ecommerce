import prisma from '../config/prisma.js';

export const getOrCreateChatRoom = async (req, res) => {
  try {
    const { name, email } = req.body;
    const userId = req.user?.id || null;

    let room = await prisma.chatRoom.findFirst({
      where: userId ? { userId, status: 'ACTIVE' } : { customerEmail: email, status: 'ACTIVE' },
      include: {
        messages: { orderBy: { createdAt: 'asc' } }
      }
    });

    if (!room) {
      room = await prisma.chatRoom.create({
        data: {
          userId,
          customerName: name || req.user?.name || 'Valued Guest',
          customerEmail: email || req.user?.email || 'guest@luxora.com',
          lastMessage: 'Chat session started.',
          messages: {
            create: {
              senderType: 'ADMIN',
              senderName: 'Maison LUXORA Concierge',
              text: 'Welcome to Maison LUXORA Concierge. How may we assist your luxury shopping experience today?'
            }
          }
        },
        include: { messages: true }
      });
    }

    res.json({ success: true, room });
  } catch (error) {
    console.error('Chat Room Error:', error);
    res.status(500).json({ success: false, message: 'Failed to initialize live chat session.' });
  }
};

export const getAdminChatRooms = async (req, res) => {
  try {
    const rooms = await prisma.chatRoom.findMany({
      include: {
        messages: { orderBy: { createdAt: 'desc' }, take: 1 }
      },
      orderBy: { updatedAt: 'desc' }
    });

    res.json({ success: true, rooms });
  } catch (error) {
    console.error('Admin Chat Rooms Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch active chat sessions.' });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { roomId, text, senderType = 'CUSTOMER', senderName } = req.body;

    if (!text || !roomId) {
      return res.status(400).json({ success: false, message: 'Room ID and message text are required.' });
    }

    const message = await prisma.chatMessage.create({
      data: {
        roomId,
        text,
        senderType,
        senderName: senderName || (senderType === 'ADMIN' ? 'Luxora Concierge' : 'Customer')
      }
    });

    // Update room status
    await prisma.chatRoom.update({
      where: { id: roomId },
      data: {
        lastMessage: text,
        updatedAt: new Date(),
        unreadCountAdmin: senderType === 'CUSTOMER' ? { increment: 1 } : undefined,
        unreadCountCustomer: senderType === 'ADMIN' ? { increment: 1 } : undefined
      }
    });

    res.status(201).json({ success: true, message });
  } catch (error) {
    console.error('Send Message Error:', error);
    res.status(500).json({ success: false, message: 'Failed to send message.' });
  }
};

export const getRoomMessages = async (req, res) => {
  try {
    const { roomId } = req.params;
    const messages = await prisma.chatMessage.findMany({
      where: { roomId },
      orderBy: { createdAt: 'asc' }
    });

    res.json({ success: true, messages });
  } catch (error) {
    console.error('Get Messages Error:', error);
    res.status(500).json({ success: false, message: 'Failed to load chat messages.' });
  }
};
