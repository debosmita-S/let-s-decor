import Order from '../models/Order.js';
import razorpay from '../config/razorpay.js';
import crypto from 'crypto';
import { validationResult } from 'express-validator';
import asyncHandler from '../middleware/asyncHandler.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
export const addOrderItems = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { cartItems, totalAmount } = req.body;

    // Whitelist only expected fields from each cart item to prevent
    // frontend-injected data from being merged into the DB document
    const sanitizedProducts = cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        image: item.image,
    }));

    const order = new Order({
        products: sanitizedProducts,
        user: req.user._id,
        totalAmount,
        paymentStatus: 'pending',
    });

    const createdOrder = await order.save();

    // If razorpay is configured, generate order ID
    if (razorpay) {
        const options = {
            amount: Math.round(totalAmount * 100), // amount in smallest currency unit (paise)
            currency: 'INR',
            receipt: createdOrder._id.toString(),
        };

        const rzpOrder = await razorpay.orders.create(options);
        createdOrder.razorpayOrderId = rzpOrder.id;
        await createdOrder.save();

        res.status(201).json({ order: createdOrder, rzpOrderId: rzpOrder.id, amount: options.amount });
    } else {
        res.status(201).json({ order: createdOrder });
    }
});

// @desc    Verify Razorpay payment
// @route   POST /api/orders/verify
// @access  Private
export const verifyPayment = asyncHandler(async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        res.status(400);
        throw new Error('Missing payment verification details');
    }

    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(sign.toString())
        .digest('hex');

    if (razorpay_signature !== expectedSign) {
        res.status(400);
        throw new Error('Invalid signature sent!');
    }

    const order = await Order.findById(orderId);
    if (!order) {
        res.status(404);
        throw new Error('Order not found');
    }

    order.paymentStatus = 'paid';
    order.razorpayPaymentId = razorpay_payment_id;
    await order.save();
    res.json({ message: 'Payment verified successfully', order });
});

// @desc    Get logged in user orders
// @route   GET /api/orders/me
// @access  Private
export const getMyOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).populate('user', 'id name email');
    res.json(orders);
});
