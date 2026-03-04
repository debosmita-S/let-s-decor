import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import axios from 'axios';
import { motion } from 'framer-motion';

const Profile = () => {
    const { userInfo } = useAuthStore();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!userInfo) {
            navigate('/login');
        } else {
            const fetchOrders = async () => {
                try {
                    const config = {
                        headers: { Authorization: `Bearer ${userInfo.token}` },
                    };
                    const { data } = await axios.get('/api/orders/me', config);
                    setOrders(data);
                } catch (err) {
                    setError(err.response?.data?.message || err.message);
                } finally {
                    setLoading(false);
                }
            };
            fetchOrders();
        }
    }, [userInfo, navigate]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto w-full"
        >
            <div className="mb-10">
                <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-2">My Profile</h1>
                <p className="text-gray-500">Welcome back, {userInfo?.name}</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-xl font-semibold mb-6">Order History</h2>

                {loading ? (
                    <div className="flex justify-center items-center py-10">
                        <span className="w-6 h-6 border-2 border-gray-200 border-t-black rounded-full animate-spin"></span>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</div>
                ) : orders.length === 0 ? (
                    <p className="text-gray-500 py-10 text-center">You haven't placed any orders yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
                                    <th className="pb-4 font-medium">Order ID</th>
                                    <th className="pb-4 font-medium">Date</th>
                                    <th className="pb-4 font-medium">Total</th>
                                    <th className="pb-4 font-medium text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {orders.map((order) => (
                                    <tr key={order._id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                                        <td className="py-4 font-medium text-gray-900">{order._id.substring(0, 8)}...</td>
                                        <td className="py-4 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                                        <td className="py-4 text-gray-900">₹{order.totalAmount.toLocaleString('en-IN')}</td>
                                        <td className="py-4 text-right">
                                            <span className={`inline-flex px-2py-1 rounded-full text-xs font-semibold px-2 py-1 ${order.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {order.paymentStatus}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {userInfo?.role === 'admin' && (
                <div className="mt-8 text-center">
                    <button onClick={() => navigate('/admin')} className="text-sm border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors">
                        Go to Admin Dashboard
                    </button>
                </div>
            )}
        </motion.div>
    );
};

export default Profile;
