import React from 'react';
import { motion } from 'framer-motion';

const RefundPolicy = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto py-16 px-4 md:px-0"
        >
            <h1 className="text-4xl font-semibold mb-8 tracking-tight">Refund & Cancellation Policy</h1>
            <div className="prose prose-sm md:prose-base text-[#737373] font-light leading-relaxed">
                <p className="mb-4"><strong>Effective Date:</strong> January 1, 2026</p>
                <p>
                    At Maison Artifacts India Pvt Ltd., we curate our pieces with immense care and precision. Because of the artisanal and highly fragile nature of our collection, our refund and cancellation policies are strict to ensure the integrity of the art.
                </p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">1. Order Cancellations</h3>
                <p>Cancellations for standard orders are only permitted within 24 hours of placing the order or before the piece has been dispatched from our Mumbai warehouse, whichever is earlier.</p>
                <p className="mt-2">To cancel an order, please email <strong className="text-gray-900">hello@maison-artifacts.in</strong> with your order ID. If the cancellation is approved, we will initiate a refund to your original method of payment (via Razorpay).</p>
                <p className="mt-2 text-gray-900 font-medium">Please Note: Bespoke or custom-commissioned pieces cannot be canceled once production has commenced.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">2. Processing of Refunds</h3>
                <p>Once your return (if applicable) is received and inspected, we will send you an email to notify you that we have received your returned item. We will also notify you of the approval or rejection of your refund based on the condition of the artifact.</p>
                <p className="mt-4">If approved, your refund will be processed, and a credit will automatically be applied to your credit card or original method of payment via Razorpay. This process typically takes between <strong>5-7 business days</strong> depending on your bank's processing times.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">3. Late or Missing Refunds</h3>
                <p>If you haven’t received a refund after 7 business days, first check your bank account again. Then contact your credit card company, as it may take some time before your refund is officially posted.</p>
                <p>Next contact your bank. There is often some processing time before a refund is posted. If you’ve done all of this and you still have not received your refund, please contact us at <strong className="text-gray-900">support@maison-artifacts.in</strong>.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">4. Non-Refundable Items</h3>
                <p>Several types of goods are exempt from being returned or refunded:</p>
                <ul className="list-disc pl-5 mt-4 space-y-2">
                    <li>Gift cards</li>
                    <li>Sale items (only regular priced items may be refunded)</li>
                    <li>Custom commissioned artworks</li>
                </ul>
            </div>
        </motion.div>
    );
};

export default RefundPolicy;
