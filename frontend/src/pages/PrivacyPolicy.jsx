import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto py-16 px-4 md:px-0"
        >
            <h1 className="text-4xl font-semibold mb-8 tracking-tight">Privacy Policy</h1>
            <div className="prose prose-sm md:prose-base text-[#737373] font-light leading-relaxed">
                <p className="mb-4"><strong>Effective Date:</strong> January 1, 2026</p>
                <p>
                    This Privacy Policy describes how Maison Artifacts India Pvt Ltd. ("we", "us", or "our") collects, uses, and shares your personal information when you visit or make a purchase from our website.
                </p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">1. Information We Collect</h3>
                <p>When you visit the site, we collect certain information about your device, your interaction with the site, and information necessary to process your purchases. We may also collect additional information if you contact us for customer support. In this Privacy Policy, we refer to any information that can uniquely identify an individual as "Personal Information".</p>
                <ul className="list-disc pl-5 mt-4 space-y-2">
                    <li><strong>Order Information:</strong> name, billing address, shipping address, payment information (processed securely via Razorpay), email address, and phone number.</li>
                    <li><strong>Device Information:</strong> version of web browser, IP address, time zone, cookie information, and what sites or products you view.</li>
                </ul>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">2. How We Use Your Personal Information</h3>
                <p>We use the Order Information that we collect generally to fulfill any orders placed through the Site (including processing your payment information, arranging for shipping, and providing you with invoices and/or order confirmations). Additionally, we use this Order Information to:</p>
                <ul className="list-disc pl-5 mt-4 space-y-2">
                    <li>Communicate with you;</li>
                    <li>Screen our orders for potential risk or fraud; and</li>
                    <li>Provide you with information or advertising relating to our products or services in line with your preferences.</li>
                </ul>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">3. Payment Processing via Razorpay</h3>
                <p>We use Razorpay for processing payments. We/Razorpay do not store your card data on their servers. The data is encrypted through the Payment Card Industry Data Security Standard (PCI-DSS) when processing payment. Your purchase transaction data is only used as long as is necessary to complete your purchase transaction. After that is complete, your purchase transaction information is not saved.</p>
                <p className="mt-2">For more insight, you may also want to read terms and conditions of Razorpay on https://razorpay.com.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">4. Sharing Your Personal Information</h3>
                <p>We share your Personal Information with third parties to help us use your Personal Information, as described above. We may also share your Personal Information to comply with applicable laws and regulations, to respond to a subpoena, search warrant or other lawful request for information we receive, or to otherwise protect our rights.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">5. Contact Us</h3>
                <p>For more information about our privacy practices, if you have questions, or if you would like to make a complaint, please contact us by e-mail at <a href="mailto:privacy@maison-artifacts.in" className="text-gray-900 underline">privacy@maison-artifacts.in</a>.</p>
            </div>
        </motion.div>
    );
};

export default PrivacyPolicy;
