import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Cart = () => {
    const { cartItems, addToCart, removeFromCart } = useCartStore();
    const navigate = useNavigate();

    const handleCheckout = () => {
        navigate('/checkout');
    };

    const calculateSubtotal = () => {
        return cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    };

    if (cartItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <Trash2 size={32} className="text-gray-400" />
                </div>
                <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
                <Link to="/products" className="bg-brand-coral text-white px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-colors">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-6xl w-full mx-auto pb-24"
        >
            <h1 className="text-4xl font-semibold tracking-tight text-gray-900 mb-12">Shopping Bag</h1>

            <div className="flex flex-col lg:flex-row gap-16">
                <div className="flex-1 space-y-8">
                    {cartItems.map((item) => (
                        <div key={item._id} className="flex gap-8 border-b border-gray-100 pb-8 group">
                            <Link to={`/products/${item._id}`} className="w-32 h-40 flex-shrink-0 bg-white shadow-sm border border-gray-100 rounded-2xl overflow-hidden hover:opacity-90 transition-opacity">
                                <img src={item.images && item.images.length > 0 ? item.images[0] : 'https://placehold.co/200x250'} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                            </Link>

                            <div className="flex flex-1 flex-col justify-between py-1">
                                <div>
                                    <div className="flex justify-between items-start mb-2">
                                        <Link to={`/products/${item._id}`} className="font-semibold text-lg text-gray-900 hover:text-brand-coral transition-colors">{item.name}</Link>
                                        <p className="font-medium text-gray-900 text-lg">₹{(item.price * item.qty).toLocaleString('en-IN')}</p>
                                    </div>
                                    <p className="text-[#737373] text-sm uppercase tracking-wider font-semibold">{item.category}</p>
                                </div>

                                <div className="flex justify-between items-end mt-4">
                                    <div className="flex items-center border border-gray-200 rounded-full bg-white select-none">
                                        <button
                                            onClick={() => addToCart(item, Math.max(1, item.qty - 1))}
                                            className="p-3 text-gray-500 hover:text-brand-coral disabled:opacity-30 transition-colors"
                                            disabled={item.qty <= 1}
                                        >
                                            <Minus size={14} strokeWidth={2.5} />
                                        </button>
                                        <span className="px-3 text-sm font-medium w-8 text-center">{item.qty}</span>
                                        <button
                                            onClick={() => addToCart(item, Math.min(item.stock, item.qty + 1))}
                                            className="p-3 text-gray-500 hover:text-brand-coral disabled:opacity-30 transition-colors"
                                            disabled={item.qty >= item.stock}
                                        >
                                            <Plus size={14} strokeWidth={2.5} />
                                        </button>
                                    </div>

                                    <button onClick={() => removeFromCart(item._id)} className="text-[#737373] hover:text-red-500 transition-colors p-2 flex items-center gap-2 text-sm font-medium">
                                        <Trash2 size={16} /> <span className="hidden sm:inline">Remove</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="w-full lg:w-[380px] flex-shrink-0">
                    <div className="bg-white border border-brand-primary shadow-sm rounded-3xl p-8 sticky top-32">
                        <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
                        <div className="space-y-4 text-sm border-b border-gray-200/60 pb-6 mb-6">
                            <div className="flex justify-between text-[#737373]">
                                <span>Subtotal</span>
                                <span className="font-medium text-gray-900">₹{calculateSubtotal().toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-[#737373]">
                                <span>Estimated Shipping</span>
                                <span className="font-medium text-gray-900">Complimentary</span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center mb-8">
                            <span className="font-semibold text-gray-900">Total</span>
                            <span className="text-2xl font-semibold tracking-tight text-gray-900">₹{calculateSubtotal().toLocaleString('en-IN')}</span>
                        </div>
                        <button
                            onClick={handleCheckout}
                            className="w-full bg-brand-coral text-white font-medium py-4 rounded-2xl hover:opacity-90 transition-all duration-300 flex justify-center items-center gap-2 shadow-md hover:shadow-lg active:scale-[0.98]"
                        >
                            Secure Checkout <ArrowRight size={18} />
                        </button>
                        <p className="text-center text-xs text-[#737373] mt-5 px-4 leading-relaxed">
                            Taxes calculated at checkout. Free shipping on all orders.
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Cart;
