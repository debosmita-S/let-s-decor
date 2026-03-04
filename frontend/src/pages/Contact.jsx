import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('Thank you for reaching out. Our concierge team will contact you within 24 hours.');
        e.target.reset();
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto py-12 flex flex-col md:flex-row gap-16 px-4 md:px-0"
        >
            <div className="md:w-1/2 space-y-8">
                <div>
                    <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#737373]">Get in Touch</span>
                    <h1 className="text-4xl font-semibold tracking-tight mt-3 mb-6">Concierge Support</h1>
                    <p className="text-[#737373] font-light leading-relaxed max-w-md">
                        Whether you are inquiring about a specific artifact, need assistance with an ongoing order, or seek interior curation advice, our dedicated team in Mumbai is at your service.
                    </p>
                </div>

                <div className="space-y-6 pt-6 border-t border-gray-100">
                    <div>
                        <h3 className="font-medium text-gray-900 mb-1">Corporate Headquarters</h3>
                        <p className="text-[#737373] font-light">Maison Artifacts India Pvt Ltd.<br />401, Artisan Enclave, Bandra West<br />Mumbai, Maharashtra 400050<br />India</p>
                    </div>
                    <div>
                        <h3 className="font-medium text-gray-900 mb-1">Direct Lines</h3>
                        <p className="text-[#737373] font-light">Phone: +91 98765 43210 <br />(Mon-Fri, 10:00 AM - 6:00 PM IST)</p>
                    </div>
                    <div>
                        <h3 className="font-medium text-gray-900 mb-1">Electronic Mail</h3>
                        <p className="text-[#737373] font-light cursor-pointer hover:text-gray-900 transition-colors">hello@maison-artifacts.in</p>
                    </div>
                </div>
            </div>

            <div className="md:w-1/2 bg-[#f5f5f7] p-8 md:p-12 rounded-3xl">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <h2 className="text-2xl font-semibold mb-2">Send a Message</h2>
                    {status && <div className="p-4 bg-green-100 text-green-800 rounded-xl text-sm mb-4">{status}</div>}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-black" placeholder="John Doe" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <input required type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-black" placeholder="john@example.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                        <textarea required rows="4" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-black" placeholder="How can we assist you?"></textarea>
                    </div>
                    <button type="submit" className="mt-4 bg-black text-white py-4 rounded-xl font-medium hover:bg-gray-800 transition-colors w-full">
                        Submit Inquiry
                    </button>
                </form>
            </div>
        </motion.div>
    );
};

export default Contact;
