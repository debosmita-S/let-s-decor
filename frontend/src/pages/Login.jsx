import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();
    const location = useLocation();
    const redirect = location.search ? location.search.split('=')[1] : '/';

    const { login, verifyOtp, userInfo, loading, error, requiresOtp, emailForOtp } = useAuthStore();
    const [otp, setOtp] = useState('');

    useEffect(() => {
        if (userInfo) {
            navigate(redirect);
        }
    }, [navigate, userInfo, redirect]);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
        } catch (err) {
            // Error is handled in store
        }
    };

    const verifyOtpHandler = async (e) => {
        e.preventDefault();
        try {
            await verifyOtp(emailForOtp, otp);
        } catch (err) {
            // Handled in store
        }
    };

    if (requiresOtp) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-md w-full mx-auto"
            >
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-2">Check your email</h1>
                    <p className="text-gray-500 text-sm">We've sent a 6-digit verification code to <strong>{emailForOtp}</strong></p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={verifyOtpHandler} className="space-y-4 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Verification Code</label>
                        <input
                            type="text"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                            maxLength="6"
                            className="w-full px-4 py-3 outline-none rounded-lg border border-gray-200 focus:border-black focus:ring-1 focus:ring-black transition-all bg-gray-50/50 text-center text-xl tracking-widest font-mono"
                            placeholder="••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading || otp.length < 6}
                        className="w-full bg-brand-coral text-white font-medium py-3 rounded-lg hover:opacity-90 transition-all active:scale-[0.98] flex justify-center items-center mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        ) : (
                            'Verify & Sign In'
                        )}
                    </button>
                </form>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-md w-full mx-auto"
        >
            <div className="text-center mb-8">
                <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-2">Welcome back</h1>
                <p className="text-gray-500 text-sm">Enter your details to access your account.</p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center border border-red-100">
                    {error}
                </div>
            )}

            <form onSubmit={submitHandler} className="space-y-5 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-4 py-2.5 outline-none rounded-lg border border-gray-200 focus:border-brand-coral focus:ring-1 focus:ring-brand-coral transition-all bg-gray-50/50"
                        placeholder="name@example.com"
                    />
                </div>

                <div>
                    <div className="flex justify-between items-center mb-1">
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <a href="#" className="text-xs text-gray-500 hover:text-black">Forgot password?</a>
                    </div>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full px-4 py-2.5 outline-none rounded-lg border border-gray-200 focus:border-brand-coral focus:ring-1 focus:ring-brand-coral transition-all bg-gray-50/50"
                        placeholder="Enter your password"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-brand-coral text-white font-medium py-3 rounded-lg hover:opacity-90 transition-all active:scale-[0.98] flex justify-center items-center mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                        'Sign In'
                    )}
                </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
                Don't have an account?{' '}
                <Link to={redirect ? `/register?redirect=${redirect}` : '/register'} className="text-brand-coral font-medium hover:underline">
                    Sign up
                </Link>
            </p>
        </motion.div>
    );
};

export default Login;
