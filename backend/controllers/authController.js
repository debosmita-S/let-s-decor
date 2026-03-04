import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import { check, validationResult } from 'express-validator';
import sendEmail from '../utils/sendEmail.js';
import asyncHandler from '../middleware/asyncHandler.js';

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpire = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    const user = await User.create({
        name,
        email,
        password,
        otp,
        otpExpire,
        isVerified: false
    });

    if (user) {
        try {
            await sendEmail({
                email: user.email,
                subject: "Let's Decor - Verification OTP",
                html: `<h1>Thanks for registering!</h1><p>Your OTP is: <strong style="font-size: 24px;">${otp}</strong></p><p>This expires in 10 minutes.</p>`
            });
        } catch (err) {
            console.error('Email send failed:', err);
        }

        res.status(201).json({
            message: 'OTP sent to email',
            requiresOtp: true,
            email: user.email
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        if (!user.isVerified) {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            user.otp = otp;
            user.otpExpire = new Date(Date.now() + 10 * 60 * 1000);
            await user.save();

            try {
                await sendEmail({
                    email: user.email,
                    subject: "Let's Decor - Login Verification OTP",
                    html: `<h1>Welcome back!</h1><p>Your OTP is: <strong style="font-size: 24px;">${otp}</strong></p><p>This expires in 10 minutes.</p>`
                });
            } catch (err) {
                console.error('Email send failed:', err);
            }

            return res.status(200).json({
                message: 'Please verify your account',
                requiresOtp: true,
                email: user.email
            });
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        });
    } else {
        res.status(401);
        throw new Error('Invalid email or password');
    }
});

// @desc    Verify OTP
// @route   POST /api/auth/verify-otp
// @access  Public
export const verifyOtp = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }

    if (user.otp !== otp || user.otpExpire < new Date()) {
        res.status(400);
        throw new Error('Invalid or expired OTP');
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpire = undefined;
    await user.save();

    res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
    });
});

// @desc    Get user profile (example of protected route)
// @route   GET /api/auth/profile
// @access  Private
export const getUserProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});
