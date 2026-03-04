import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto py-12 px-4 md:px-0"
        >
            <h1 className="text-4xl font-semibold mb-8 tracking-tight text-center">Our Story</h1>

            <div className="prose prose-lg text-[#737373] mx-auto font-light leading-relaxed">
                <p className="mb-6">
                    Maison Artifacts was born from a simple observation: modern spaces are increasingly filled with identical, mass-produced decor that lacks soul.
                    Founded in 2023 in Mumbai, India, our mission is to resurrect the appreciation for monumental craftsmanship.
                </p>
                <p className="mb-6">
                    We travel across the subcontinent and beyond to partner exclusively with multi-generational artisan families.
                    Whether it is master glassblowers in Venice, fourth-generation stone carvers in Rajasthan, or master potters in Oaxaca, we forge direct relationships
                    that bypass traditional intermediaries to bring breathtaking show pieces directly to your home.
                </p>
                <div className="my-12">
                    <img
                        src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200"
                        alt="The Workshop"
                        className="rounded-3xl w-full h-[400px] object-cover grayscale opacity-90"
                    />
                </div>
                <h2 className="text-2xl font-medium text-gray-900 mb-4">Our Sustainability Pledge</h2>
                <p className="mb-6">
                    Creating legacy items inherently fights the throwaway culture of modern consumerism. But we go further.
                    We mandate zero-waste policies in all our partner workshops. Every shipment is fulfilled using 100% biodegradable or recycled packaging,
                    and our entire supply chain's carbon footprint is actively offset through verified environmental funds.
                </p>
            </div>
        </motion.div>
    );
};

export default About;
