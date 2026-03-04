import express from 'express';
import { check } from 'express-validator';
import { registerUser, loginUser, getUserProfile, verifyOtp } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post(
    '/verify-otp',
    [
        check('email', 'Please include a valid email').isEmail().normalizeEmail(),
        check('otp', 'OTP must be a 6-digit number').isLength({ min: 6, max: 6 }).isNumeric(),
    ],
    verifyOtp
);

router.post(
    '/register',
    [
        check('name', 'Name is required').not().isEmpty().trim().escape(),
        check('email', 'Please include a valid email').isEmail().normalizeEmail(),
        check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
    ],
    registerUser
);

router.post(
    '/login',
    [
        check('email', 'Please include a valid email').isEmail().normalizeEmail(),
        check('password', 'Password is required').exists(),
    ],
    loginUser
);

router.get('/profile', protect, getUserProfile);

export default router;
