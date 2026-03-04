import React from 'react';
import { motion } from 'framer-motion';

const ReturnPolicy = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto py-16 px-4 md:px-0"
        >
            <h1 className="text-4xl font-semibold mb-8 tracking-tight">Return & Shipping Policy</h1>
            <div className="prose prose-sm md:prose-base text-[#737373] font-light leading-relaxed">
                <p className="mb-4"><strong>Effective Date:</strong> January 1, 2026</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">1. Return Eligibility</h3>
                <p>Our policy lasts 7 days. If 7 days have gone by since your purchase was delivered, unfortunately, we can’t offer you a return or exchange.</p>
                <p className="mt-4">To be eligible for a return, your item must be unused and in the exact same condition that you received it. It must also be in the original bespoke packaging, including all certificates of authenticity.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">2. Damages and Issues</h3>
                <p>Please inspect your artifact upon reception and contact us immediately if the item is defective, damaged, or if you receive the wrong item, so that we can evaluate the issue and make it right.</p>
                <p className="mt-2 text-gray-900 font-medium">Important: You must provide an unboxing video without any cuts as proof of damage during transit. Claims without verifiable video evidence will not be entertained due to the fragile nature of our pieces.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">3. Return Shipping</h3>
                <p>To return your product, please email us first to receive a Return Merchandise Authorization (RMA) and the shipping address.</p>
                <p className="mt-4"><strong>You will be responsible for paying for your own shipping costs for returning your item.</strong> Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.</p>
                <p className="mt-4">You should consider using a trackable shipping service or purchasing shipping insurance. Given the value of our artifacts, we don’t guarantee that we will receive your returned item without proper tracking.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">4. Domestic Shipping (India)</h3>
                <p>We deliver across India utilizing premier logistics partners. Orders are generally dispatched within 2-3 business days. Depending on your location, delivery typically occurs within 5-7 business days post-dispatch.</p>
                <p className="mt-2">Shipping fees are calculated at checkout based on the volumetric weight of the artifact.</p>
            </div>
        </motion.div>
    );
};

export default ReturnPolicy;
