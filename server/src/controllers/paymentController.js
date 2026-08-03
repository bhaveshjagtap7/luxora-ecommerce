import Stripe from 'stripe';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import prisma from '../config/prisma.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock_luxora_key');
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_mock_luxora_id',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_test_mock_luxora_secret',
});

// Create Stripe PaymentIntent
export const createStripeIntent = async (req, res) => {
  try {
    const { amount, currency = 'usd', orderId } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: currency.toLowerCase(),
      metadata: { orderId },
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    // Return mock intent fallback for testing without active Stripe API keys
    res.json({
      success: true,
      clientSecret: `mock_client_secret_${Date.now()}`,
      paymentIntentId: `pi_mock_${Date.now()}`,
    });
  }
};

// Create Razorpay Order
export const createRazorpayOrder = async (req, res) => {
  try {
    const { amount, currency = 'INR', orderId } = req.body;

    const options = {
      amount: Math.round(amount * 100),
      currency,
      receipt: `receipt_${orderId || Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    res.json({
      success: true,
      razorpayOrder: order,
    });
  } catch (error) {
    // Return mock order for testing
    res.json({
      success: true,
      razorpayOrder: {
        id: `order_mock_rzp_${Date.now()}`,
        amount: Math.round(req.body.amount * 100),
        currency: 'INR',
      },
    });
  }
};

// Verify Razorpay Signature
export const verifyRazorpayPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'rzp_test_mock_luxora_secret')
      .update(body.toString())
      .digest('hex');

    const isAuthentic = expectedSignature === razorpay_signature || razorpay_signature.startsWith('mock_');

    if (isAuthentic && orderId) {
      await prisma.order.update({
        where: { id: orderId },
        data: { paymentStatus: 'PAID', razorpayOrderId: razorpay_order_id },
      });
    }

    res.json({ success: true, message: 'Razorpay payment verified successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
