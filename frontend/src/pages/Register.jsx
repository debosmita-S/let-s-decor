import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState(null);

    const navigate = useNavigate();
    const location = useLocation();
    const redirect = location.search ? location.search.split('=')[1] : '/';

    const { register, verifyOtp, userInfo, loading, error, requiresOtp, emailForOtp } = useAuthStore();
    const [otp, setOtp] = useState('');

    useEffect(() => {
        if (userInfo) {
            navigate(redirect);
        }
    }, [navigate, userInfo, redirect]);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setMessage('Passwords do not match');
        } else {
            setMessage(null);
            try {
                await register(name, email, password);
            } catch (err) {
                // Handled in store
            }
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
                            'Verify & Create Account'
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
                <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-2">Create an account</h1>
                <p className="text-gray-500 text-sm">Join us to start shopping.</p>
            </div>

            {(error || message) && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center border border-red-100">
                    {message || error}
                </div>
            )}

            <form onSubmit={submitHandler} className="space-y-4 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full px-4 py-2.5 outline-none rounded-lg border border-gray-200 focus:border-brand-coral focus:ring-1 focus:ring-brand-coral transition-all bg-gray-50/50"
                        placeholder="John Doe"
                    />
                </div>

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
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full px-4 py-2.5 outline-none rounded-lg border border-gray-200 focus:border-brand-coral focus:ring-1 focus:ring-brand-coral transition-all bg-gray-50/50"
                        placeholder="Enter your password"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className="w-full px-4 py-2.5 outline-none rounded-lg border border-gray-200 focus:border-brand-coral focus:ring-1 focus:ring-brand-coral transition-all bg-gray-50/50"
                        placeholder="Confirm your password"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-brand-coral text-white font-medium py-3 rounded-lg hover:opacity-90 transition-all active:scale-[0.98] flex justify-center items-center mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                        'Create Account'
                    )}
                </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
                Already have an account?{' '}
                <Link to={redirect ? `/login?redirect=${redirect}` : '/login'} className="text-brand-coral font-medium hover:underline">
                    Sign in
                </Link>
            </p>
        </motion.div>
    );
};

export default Register;
