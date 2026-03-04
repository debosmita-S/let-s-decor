import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-16 mt-24">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm font-light">
                {/* Brand */}
                <div className="flex flex-col gap-4">
                    <span className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                        <img src="/images/logo.png" alt="Let's Decor Logo" className="h-9 w-9 object-contain" />
                        Let's Decor
                    </span>
                    <p className="text-sm font-light text-gray-400 max-w-xs">
                        Curated artifacts and sculptural pieces designed to outlive transient trends.
                    </p>
                </div>

                {/* Links */}
                <div className="flex flex-col gap-4">
                    <span className="font-semibold text-white tracking-wide">Explore</span>
                    <div className="flex flex-col gap-2 text-sm font-light text-gray-400">
                        <Link to="/products" className="hover:text-white transition-colors">The Collection</Link>
                        <Link to="/about" className="hover:text-white transition-colors">Our Story</Link>
                        <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <span className="font-semibold text-white tracking-wide">Policies</span>
                    <div className="flex flex-col gap-2 text-sm font-light text-gray-400">
                        <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
                        <Link to="/return-policy" className="hover:text-white transition-colors">Return Policy</Link>
                        <Link to="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link>
                        <Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
                    </div>
                </div>

                {/* Support */}
                <div className="flex flex-col gap-4">
                    <span className="font-semibold text-white tracking-wide">Support</span>
                    <div className="flex flex-col gap-2 text-sm font-light text-gray-400">
                        <a href="mailto:hello@letsdecor.in" className="hover:text-white transition-colors">hello@letsdecor.in</a>
                        <span>+91 98765 43210</span>
                    </div>
                </div>
            </div>

            <div className="pt-8 mt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-gray-500 px-6 max-w-7xl mx-auto w-full">
                <p>&copy; {new Date().getFullYear()} Let's Decor. All rights reserved.</p>
                <div className="flex items-center gap-2">
                    <span>Secure Payments via Razorpay</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
