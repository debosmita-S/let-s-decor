import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import axios from 'axios';
import { motion } from 'framer-motion';

const Checkout = () => {
    const { cartItems, clearCart } = useCartStore();
    const { userInfo } = useAuthStore();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!userInfo) {
            navigate('/login?redirect=/checkout');
        }
        if (cartItems.length === 0) {
            navigate('/cart');
        }
    }, [userInfo, navigate, cartItems]);

    const calculateSubtotal = () => {
        return cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    };

    const handlePayment = async () => {
        setLoading(true);
        setError(null);
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            // 1. Create order on backend (returns Razorpay order id)
            const { data } = await axios.post('/api/orders', {
                cartItems,
                totalAmount: calculateSubtotal()
            }, config);

            const { order, rzpOrderId, amount } = data;

            // 2. Initialize Razorpay
            const options = {
                key: 'YOUR_RAZORPAY_KEY_ID', // Replaced in production via env or fetching api config
                amount: amount,
                currency: 'INR',
                name: 'SHOP. Minimal E-Commerce',
                description: 'Test Transaction',
                order_id: rzpOrderId,
                handler: async function (response) {
                    // 3. Verify Payment
                    try {
                        const verifyRes = await axios.post('/api/orders/verify', {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            orderId: order._id
                        }, config);

                        if (verifyRes.data.message === 'Payment verified successfully') {
                            clearCart();
                            navigate('/profile'); // or success page
                        }
                    } catch (err) {
                        setError(err.response?.data?.message || err.message);
                    }
                },
                prefill: {
                    name: userInfo.name,
                    email: userInfo.email,
                },
                theme: {
                    color: '#F88379', // brand-coral
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();

        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-xl mx-auto w-full"
        >
            <div className="text-center mb-8">
                <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-2">Checkout</h1>
                <p className="text-gray-500 text-sm">Review your order and pay securely.</p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center border border-red-100">
                    {error}
                </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h3 className="font-medium text-lg mb-4 text-gray-900 border-b border-gray-100 pb-3">Order Preview</h3>

                <div className="space-y-4 mb-6">
                    {cartItems.map((item) => (
                        <div key={item._id} className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden">
                                    <img src={item.images && item.images.length > 0 ? item.images[0] : 'https://placehold.co/100'} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{item.name}</p>
                                    <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                                </div>
                            </div>
                            <p className="text-sm font-medium">₹{(item.price * item.qty).toLocaleString('en-IN')}</p>
                        </div>
                    ))}
                </div>

                <div className="border-t border-gray-100 pt-4 mb-8 space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Subtotal</span>
                        <span>₹{calculateSubtotal().toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-100">
                        <span className="font-semibold text-gray-900">Total</span>
                        <span className="text-xl font-bold text-gray-900">₹{calculateSubtotal().toLocaleString('en-IN')}</span>
                    </div>
                </div>

                <button
                    onClick={handlePayment}
                    disabled={loading}
                    className="w-full bg-brand-coral text-white font-medium py-4 rounded-xl hover:opacity-90 transition-all active:scale-[0.98] flex justify-center items-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                        <>Pay ₹{calculateSubtotal().toLocaleString('en-IN')}</>
                    )}
                </button>
                <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                    Secured by <span className="font-semibold">Razorpay</span>
                </p>
            </div>
        </motion.div>
    );
};

export default Checkout;
