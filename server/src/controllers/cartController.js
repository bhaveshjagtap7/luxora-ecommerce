import prisma from '../config/prisma.js';

// Get Cart
export const getCart = async (req, res) => {
  try {
    const cartItems = await prisma.cartItem.findMany({
      where: { userId: req.user.id },
      include: {
        product: {
          include: { images: true },
        },
        variant: true,
      },
    });

    res.json({ success: true, cart: cartItems });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add / Update Cart Item
export const addToCart = async (req, res) => {
  try {
    const { productId, variantId, quantity = 1 } = req.body;

    const existingItem = await prisma.cartItem.findFirst({
      where: {
        userId: req.user.id,
        productId,
        variantId: variantId || null,
      },
    });

    if (existingItem) {
      const updatedItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + parseInt(quantity) },
        include: { product: { include: { images: true } }, variant: true },
      });
      return res.json({ success: true, message: 'Cart updated.', cartItem: updatedItem });
    }

    const newItem = await prisma.cartItem.create({
      data: {
        userId: req.user.id,
        productId,
        variantId: variantId || null,
        quantity: parseInt(quantity),
      },
      include: { product: { include: { images: true } }, variant: true },
    });

    res.status(201).json({ success: true, message: 'Item added to cart.', cartItem: newItem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Cart Quantity
export const updateCartQuantity = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    if (parseInt(quantity) <= 0) {
      await prisma.cartItem.delete({ where: { id } });
      return res.json({ success: true, message: 'Item removed from cart.' });
    }

    const updated = await prisma.cartItem.update({
      where: { id },
      data: { quantity: parseInt(quantity) },
      include: { product: { include: { images: true } }, variant: true },
    });

    res.json({ success: true, cartItem: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Remove Cart Item
export const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.cartItem.delete({ where: { id } });
    res.json({ success: true, message: 'Item removed from cart.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Clear Cart
export const clearCart = async (req, res) => {
  try {
    await prisma.cartItem.deleteMany({ where: { userId: req.user.id } });
    res.json({ success: true, message: 'Cart cleared.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
