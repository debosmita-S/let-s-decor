import React from 'react';
import { motion } from 'framer-motion';

const Disclaimer = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto py-16 px-4 md:px-0"
        >
            <h1 className="text-4xl font-semibold mb-8 tracking-tight">Disclaimer</h1>
            <div className="prose prose-sm md:prose-base text-[#737373] font-light leading-relaxed">
                <p className="mb-4"><strong>Effective Date:</strong> January 1, 2026</p>
                <p>
                    The information provided by Maison Artifacts India Pvt Ltd. ("we", "us", or "our") on this website is for general informational and aesthetic purposes only. All information on the site is provided in good faith, however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.
                </p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">1. Artisanal Goods Disclaimer</h3>
                <p>Our collection consists of handcrafted sculptures, glassware, stone objects, and organic artifacts. By their very nature, these pieces feature inconsistencies, natural blemishes, and variations in texture and color.</p>
                <p className="mt-4">Photographs on our website attempt to accurately represent the artifacts; however, colors may vary depending on your monitor settings and the lighting in the photography environment. You acknowledge that purchasing handmade objects involves embracing these distinctive marks of human craftsmanship.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">2. External Links Disclaimer</h3>
                <p>The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability or completeness by us.</p>
                <p className="mt-4 mt-2">We utilize <strong>Razorpay</strong> as our third-party payment gateway. We do not assume any responsibility for the actions, privacy policies, or terms of any third-party services.</p>

                <h3 className="text-xl text-gray-900 font-medium mt-8 mb-4">3. Limitation of Liability</h3>
                <p>Under no circumstance shall we have any liability to you for any loss or damage of any kind incurred as a result of the use of the site or reliance on any information provided on the site. Your use of the site and your reliance on any information on the site is solely at your own risk.</p>
            </div>
        </motion.div>
    );
};

export default Disclaimer;
