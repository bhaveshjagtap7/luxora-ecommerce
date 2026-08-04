import prisma from '../config/prisma.js';

export const getCustomerLoyaltyInfo = async (req, res) => {
  try {
    const userId = req.user.id;

    let user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        rewardPoints: true,
        walletBalance: true,
        referralCode: true,
        vipTier: true,
        birthday: true
      }
    });

    if (!user.referralCode) {
      const generatedCode = `LUX-${user.name.substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
      user = await prisma.user.update({
        where: { id: userId },
        data: { referralCode: generatedCode },
        select: {
          id: true,
          name: true,
          email: true,
          rewardPoints: true,
          walletBalance: true,
          referralCode: true,
          vipTier: true,
          birthday: true
        }
      });
    }

    const pointHistory = await prisma.rewardPoint.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 20
    });

    const walletHistory = await prisma.walletTransaction.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 20
    });

    res.json({
      success: true,
      loyalty: {
        points: user.rewardPoints,
        walletBalance: user.walletBalance,
        referralCode: user.referralCode,
        vipTier: user.vipTier,
        birthday: user.birthday,
        referralLink: `${process.env.CLIENT_URL || 'http://localhost:5173'}?ref=${user.referralCode}`,
        pointHistory,
        walletHistory
      }
    });
  } catch (error) {
    console.error('Loyalty Info Error:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve loyalty account details.' });
  }
};

export const applyGiftCard = async (req, res) => {
  try {
    const { code, cartAmount } = req.body;
    if (!code) return res.status(400).json({ success: false, message: 'Gift card code is required.' });

    const card = await prisma.giftCard.findUnique({ where: { code } });
    if (!card) return res.status(404).json({ success: false, message: 'Invalid gift card code.' });
    if (card.isExpired || card.currentBalance <= 0) {
      return res.status(400).json({ success: false, message: 'Gift card balance is exhausted or card expired.' });
    }

    const appliedDiscount = Math.min(card.currentBalance, cartAmount || card.currentBalance);

    res.json({
      success: true,
      card: {
        code: card.code,
        appliedDiscount,
        remainingBalance: card.currentBalance - appliedDiscount
      },
      message: `Gift Card applied! $${appliedDiscount.toFixed(2)} discount applied to order.`
    });
  } catch (error) {
    console.error('Apply Gift Card Error:', error);
    res.status(500).json({ success: false, message: 'Failed to apply gift card.' });
  }
};

export const issueGiftCardAdmin = async (req, res) => {
  try {
    const { amount, recipientEmail } = req.body;
    const adminId = req.user?.id;

    const code = `LUX-GC-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    const card = await prisma.giftCard.create({
      data: {
        code,
        initialValue: Number(amount),
        currentBalance: Number(amount),
        issuedById: adminId || null,
        recipientEmail: recipientEmail || null
      }
    });

    res.status(201).json({ success: true, card, message: 'Luxury Gift Card created successfully.' });
  } catch (error) {
    console.error('Issue Gift Card Error:', error);
    res.status(500).json({ success: false, message: 'Failed to issue gift card.' });
  }
};

export const redeemRewardPoints = async (req, res) => {
  try {
    const { pointsToRedeem } = req.body;
    const userId = req.user.id;

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user.rewardPoints < pointsToRedeem) {
      return res.status(400).json({ success: false, message: 'Insufficient reward points.' });
    }

    // 100 points = $5 discount
    const dollarDiscount = (pointsToRedeem / 100) * 5;

    await prisma.user.update({
      where: { id: userId },
      data: { rewardPoints: { decrement: pointsToRedeem } }
    });

    await prisma.rewardPoint.create({
      data: {
        userId,
        points: -pointsToRedeem,
        action: 'REDEEM',
        description: `Redeemed ${pointsToRedeem} points for $${dollarDiscount.toFixed(2)} store credit discount.`
      }
    });

    res.json({ success: true, discountAmount: dollarDiscount, message: `Successfully redeemed ${pointsToRedeem} points!` });
  } catch (error) {
    console.error('Redeem Points Error:', error);
    res.status(500).json({ success: false, message: 'Failed to redeem reward points.' });
  }
};
