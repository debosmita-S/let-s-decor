import express from 'express';
import { check } from 'express-validator';
import {
    addOrderItems,
    verifyPayment,
    getMyOrders,
} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

const createOrderValidation = [
    check('cartItems')
        .isArray({ min: 1 })
        .withMessage('Cart must contain at least one item'),
    check('cartItems.*.name')
        .not().isEmpty()
        .withMessage('Each cart item must have a name'),
    check('cartItems.*.quantity')
        .isInt({ min: 1 })
        .withMessage('Each item quantity must be a positive integer'),
    check('cartItems.*.price')
        .isFloat({ min: 0 })
        .withMessage('Each item price must be a non-negative number'),
    check('totalAmount')
        .isFloat({ min: 0 })
        .withMessage('Total amount must be a non-negative number'),
];

router.route('/').post(protect, createOrderValidation, addOrderItems);
router.route('/me').get(protect, getMyOrders);
router.route('/verify').post(protect, verifyPayment);

export default router;
