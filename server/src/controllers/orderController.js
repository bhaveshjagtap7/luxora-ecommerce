import prisma from '../config/prisma.js';

// Create Order
export const createOrder = async (req, res) => {
  try {
    const {
      items,
      shippingAddress,
      paymentMethod = 'COD',
      couponCode,
      notes,
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart items cannot be empty.' });
    }

    let itemsPrice = 0;
    const orderItemsData = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) continue;

      const price = item.variantPrice || product.price;
      itemsPrice += price * item.quantity;

      orderItemsData.push({
        productId: product.id,
        variantId: item.variantId || null,
        name: product.title,
        sku: product.sku,
        price,
        quantity: item.quantity,
        image: item.image || product.images?.[0]?.url || null,
      });

      // Deduct Stock
      await prisma.product.update({
        where: { id: product.id },
        data: { stock: { decrement: item.quantity } },
      });
    }

    let discountPrice = 0;
    if (couponCode) {
      const coupon = await prisma.coupon.findUnique({ where: { code: couponCode } });
      if (coupon && coupon.isActive && new Date() <= new Date(coupon.validUntil)) {
        if (coupon.discountType === 'PERCENTAGE') {
          discountPrice = (itemsPrice * coupon.discountValue) / 100;
          if (coupon.maxDiscount && discountPrice > coupon.maxDiscount) discountPrice = coupon.maxDiscount;
        } else {
          discountPrice = coupon.discountValue;
        }
        await prisma.coupon.update({
          where: { id: coupon.id },
          data: { timesUsed: { increment: 1 } },
        });
      }
    }

    const taxPrice = itemsPrice * 0.08; // 8% Tax
    const shippingPrice = itemsPrice > 500 ? 0 : 50; // Free shipping over $500
    const totalPrice = itemsPrice + taxPrice + shippingPrice - discountPrice;

    const orderNumber = `LUX-${Math.floor(100000 + Math.random() * 900000)}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: req.user ? req.user.id : null,
        guestEmail: !req.user ? shippingAddress.email : undefined,
        paymentMethod,
        paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PENDING',
        status: 'PROCESSING',
        itemsPrice,
        taxPrice,
        shippingPrice,
        discountPrice,
        totalPrice,
        shippingAddress: JSON.stringify(shippingAddress),
        notes,
        items: { create: orderItemsData },
        timeline: {
          create: [
            { status: 'PROCESSING', title: 'Order Confirmed', description: 'Your order has been placed successfully.' },
          ],
        },
      },
      include: { items: true, timeline: true },
    });

    // Clear user cart if logged in
    if (req.user) {
      await prisma.cartItem.deleteMany({ where: { userId: req.user.id } });
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully.',
      order,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get User Orders
export const getUserOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: { items: true, timeline: true, returnRequests: true },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Order Details by ID / Order Number
export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await prisma.order.findFirst({
      where: {
        OR: [{ id }, { orderNumber: id }],
      },
      include: { items: true, timeline: { orderBy: { createdAt: 'asc' } }, returnRequests: true },
    });

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Get All Orders
export const getAllOrders = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = {};
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { orderNumber: { contains: search } },
        { guestEmail: { contains: search } },
      ];
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        skip,
        take: parseInt(limit),
        include: { user: { select: { name: true, email: true } }, items: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.order.count({ where }),
    ]);

    res.json({ success: true, orders, total });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Update Order Status
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, trackingNumber, carrier, paymentStatus } = req.body;

    const existingOrder = await prisma.order.findUnique({ where: { id } });
    if (!existingOrder) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        status: status || existingOrder.status,
        paymentStatus: paymentStatus || existingOrder.paymentStatus,
        trackingNumber: trackingNumber || existingOrder.trackingNumber,
        carrier: carrier || existingOrder.carrier,
        timeline: {
          create: {
            status: status || existingOrder.status,
            title: `Order status updated to ${status}`,
            description: trackingNumber ? `Tracking #${trackingNumber} via ${carrier}` : undefined,
          },
        },
      },
      include: { timeline: true, items: true },
    });

    res.json({ success: true, message: 'Order status updated.', order: updatedOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Request Return / Refund
export const createReturnRequest = async (req, res) => {
  try {
    const { orderId, reason, comments } = req.body;

    const returnReq = await prisma.returnRequest.create({
      data: {
        orderId,
        userId: req.user.id,
        reason,
        comments,
      },
    });

    await prisma.order.update({
      where: { id: orderId },
      data: { status: 'RETURNED' },
    });

    res.status(201).json({ success: true, message: 'Return request submitted successfully.', returnRequest: returnReq });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Coupon Validation
export const validateCoupon = async (req, res) => {
  try {
    const { code, amount } = req.body;
    const coupon = await prisma.coupon.findUnique({ where: { code } });

    if (!coupon || !coupon.isActive || new Date() > new Date(coupon.validUntil)) {
      return res.status(400).json({ success: false, message: 'Invalid or expired coupon code.' });
    }

    if (amount < coupon.minPurchase) {
      return res.status(400).json({ success: false, message: `Minimum purchase of $${coupon.minPurchase} required.` });
    }

    let discount = 0;
    if (coupon.discountType === 'PERCENTAGE') {
      discount = (amount * coupon.discountValue) / 100;
      if (coupon.maxDiscount && discount > coupon.maxDiscount) discount = coupon.maxDiscount;
    } else {
      discount = coupon.discountValue;
    }

    res.json({ success: true, discount, coupon });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
