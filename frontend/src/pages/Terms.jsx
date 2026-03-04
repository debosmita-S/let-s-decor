import React from 'react';
import { motion } from 'framer-motion';

const Terms = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto py-16 px-4 md:px-0"
        >
            <h1 className="text-4xl font-semibold mb-8 tracking-tight">Terms & Conditions</h1>
            <div className="prose prose-sm md:prose-base text-[#737373] font-light leading-relaxed">
                <p className="mb-4"><strong>Effective Date:</strong> January 1, 2026</p>
                <p>
                    These Terms & Conditions ("Terms") govern your use of the Maison Artifacts India Pvt Ltd. website and your purchase of products from us. By accessing our website or purchasing our products, you agree to be bound by these Terms.
                </p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">1. Use of the Site</h3>
                <p>You agree to use our website only for lawful purposes and in a way that does not infringe the rights of, restrict, or inhibit anyone else's use and enjoyment of the website. Prohibited behavior includes harassing or causing distress or inconvenience to any other user, transmitting obscene or offensive content, or disrupting the normal flow of dialogue within our website.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">2. Product Information and Pricing</h3>
                <p>We strive to provide accurate product descriptions and pricing. However, errors may occur. If we discover an error in the price of any products which you have ordered, we will inform you of this as soon as possible and give you the option of reconfirming your order at the correct price or cancelling it.</p>
                <p className="mt-4">All prices are inclusive of GST unless explicitly stated otherwise. Delivery costs will be charged in addition; such additional charges are clearly displayed where applicable and included in the 'Total Cost'.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">3. Payments</h3>
                <p>All payments are processed securely through our authorized payment gateway, Razorpay. We accept all major credit cards, debit cards, net banking, and contemporary UPI applications. You represent and warrant that the payment details provided are valid and correct and that you have sufficient funds to cover the purchase.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">4. Artisanal Variances</h3>
                <p>Because our show pieces are handcrafted by artisans utilizing natural materials, slight variations in color, texture, and dimensions are inherent to the product and should not be considered defects. These nuances are the signature of authenticity.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">5. Limitation of Liability</h3>
                <p>To the fullest extent permitted by applicable law, Maison Artifacts India Pvt Ltd. shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">6. Governing Law</h3>
                <p>These Terms shall be governed and construed in accordance with the laws of India. Any disputes relating to these terms and conditions shall be subject to the exclusive jurisdiction of the courts of Mumbai, Maharashtra.</p>
            </div>
        </motion.div>
    );
};

export default Terms;
