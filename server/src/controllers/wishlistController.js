import prisma from '../config/prisma.js';

// Get Wishlist
export const getWishlist = async (req, res) => {
  try {
    const wishlist = await prisma.wishlistItem.findMany({
      where: { userId: req.user.id },
      include: {
        product: {
          include: { images: true, category: true },
        },
      },
    });

    res.json({ success: true, wishlist });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Toggle Wishlist Item
export const toggleWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    const existing = await prisma.wishlistItem.findFirst({
      where: {
        userId: req.user.id,
        productId,
      },
    });

    if (existing) {
      await prisma.wishlistItem.delete({ where: { id: existing.id } });
      return res.json({ success: true, isWishlisted: false, message: 'Removed from wishlist.' });
    }

    const newItem = await prisma.wishlistItem.create({
      data: {
        userId: req.user.id,
        productId,
      },
      include: { product: { include: { images: true } } },
    });

    res.status(201).json({ success: true, isWishlisted: true, message: 'Added to wishlist.', item: newItem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
