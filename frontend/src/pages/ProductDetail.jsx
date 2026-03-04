import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProductStore } from '../store/productStore';
import { useCartStore } from '../store/cartStore';
import { motion } from 'framer-motion';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { productDetails: product, loading, error, fetchProductDetails } = useProductStore();
    const { addToCart } = useCartStore();
    const [qty, setQty] = useState(1);
    const [addingStr, setAddingStr] = useState(false);

    useEffect(() => {
        fetchProductDetails(id);
    }, [id, fetchProductDetails]);

    const handleAddToCart = () => {
        setAddingStr(true);
        addToCart(product, qty);
        setTimeout(() => {
            setAddingStr(false);
            // navigate('/cart'); optionally navigate
        }, 500);
    };

    if (loading || !product) {
        return (
            <div className="flex justify-center items-center h-64">
                <span className="w-8 h-8 border-2 border-gray-200 border-t-brand-coral rounded-full animate-spin"></span>
            </div>
        );
    }

    if (error) {
        return <div className="text-red-500 text-center">{error}</div>;
    }

    return (
        <React.Fragment>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 md:items-start"
            >
                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-white/60 sticky top-28 shadow-sm">
                    <img
                        src={product.images && product.images.length > 0 ? product.images[0] : 'https://placehold.co/800x1000/eaeaea/a3a3a3'}
                        alt={product.name}
                        className="w-full h-full object-cover mix-blend-multiply opacity-95"
                    />
                </div>

                <div className="flex flex-col pt-4 md:pt-16 pb-20">
                    <motion.p
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                        className="text-[#737373] mb-3 uppercase tracking-[0.2em] text-xs font-semibold"
                    >
                        {product.category}
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className="text-4xl lg:text-5xl font-semibold tracking-tight text-gray-900 mb-6 leading-tight"
                    >
                        {product.name}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                        className="text-2xl text-gray-900 font-medium mb-10"
                    >
                        ₹{product.price.toLocaleString('en-IN')}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                        className="prose prose-sm md:prose-base text-[#737373] mb-12 leading-relaxed border-t border-b border-gray-100 py-10 font-light"
                    >
                        {product.description}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                        className="flex flex-col gap-8"
                    >
                        <div className="flex items-center gap-6">
                            <span className="text-sm font-medium text-gray-900">Quantity</span>
                            <select
                                value={qty}
                                onChange={(e) => setQty(Number(e.target.value))}
                                className="border border-brand-coral/20 rounded-xl px-5 py-3 outline-none focus:border-brand-coral focus:ring-1 focus:ring-brand-coral bg-white w-28 text-center transition-all cursor-pointer"
                            >
                                {[...Array(Math.max(product.stock, 0)).keys()].map((x) => (
                                    <option key={x + 1} value={x + 1}>
                                        {x + 1}
                                    </option>
                                ))}
                                {product.stock === 0 && <option value="0">0</option>}
                            </select>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            disabled={product.stock === 0 || addingStr}
                            className={`w-full py-5 rounded-2xl font-medium tracking-wide transition-all duration-300 active:scale-[0.98] flex justify-center items-center shadow-md ${product.stock === 0
                                ? 'bg-white/50 text-gray-400 cursor-not-allowed shadow-none border border-gray-200'
                                : addingStr
                                    ? 'bg-brand-blue text-gray-900'
                                    : 'bg-brand-coral text-white hover:opacity-90 hover:shadow-xl'
                                }`}
                        >
                            {product.stock === 0 ? 'Out of Stock' : addingStr ? 'Added to Cart ✓' : 'Add to Bag'}
                        </button>

                        {product.stock > 0 && product.stock <= 5 && (
                            <p className="text-sm text-orange-600 font-medium text-center">Only {product.stock} pieces remaining.</p>
                        )}
                    </motion.div>

                    <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col gap-6">
                        <details className="group cursor-pointer">
                            <summary className="flex justify-between items-center font-medium text-gray-900 list-none text-lg">
                                The Story Behind the Piece
                                <span className="transition group-open:rotate-180">↓</span>
                            </summary>
                            <p className="text-[#737373] font-light mt-4 leading-relaxed text-sm md:text-base">
                                This artifact isn't stamped out by machines. It is the culmination of weeks of labor by master artisans who have perfected their respective crafts over generations. By rejecting mass production, we embrace the slight, beautiful imperfections that make this piece definitively yours.
                            </p>
                        </details>

                        <details className="group cursor-pointer">
                            <summary className="flex justify-between items-center font-medium text-gray-900 list-none text-lg border-t border-gray-200 pt-6">
                                Shipping & Sustainability
                                <span className="transition group-open:rotate-180">↓</span>
                            </summary>
                            <p className="text-[#737373] font-light mt-4 leading-relaxed text-sm md:text-base">
                                We offset 100% of carbon emissions born from shipping this piece to your door. It arrives in custom-engineered, fully biodegradable packaging designed to protect the piece without punishing the planet.
                            </p>
                        </details>
                    </div>
                </div>
            </motion.div>

            {/* Fake Reviews Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                className="col-span-full mt-10 md:mt-20 pt-16 border-t border-gray-100"
            >
                <div className="flex flex-col items-center mb-16 text-center">
                    <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#737373] mb-3">Owner Experiences</span>
                    <h3 className="text-3xl font-semibold tracking-tight">Voices of the Collective</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { name: "Eleanor V.", text: "Absolutely transfixed by the gravity this adds to my living space. It's not decor; it's a focal point.", stars: 5 },
                        { name: "James T.", text: "The craftsmanship is immediately apparent. You can feel the weight of the material. Worth every penny.", stars: 5 },
                        { name: "Sophia M.", text: "Arrived in beautiful, plastic-free packaging. The asymmetrical curves catch the afternoon light perfectly.", stars: 5 }
                    ].map((review, i) => (
                        <div key={i} className="bg-white/60 shadow-sm border border-brand-primary p-8 rounded-3xl space-y-4">
                            <div className="flex gap-1 text-brand-coral">
                                {[...Array(review.stars)].map((_, j) => <span key={j}>★</span>)}
                            </div>
                            <p className="font-light text-gray-900 leading-relaxed">"{review.text}"</p>
                            <p className="text-xs font-semibold text-[#737373] uppercase tracking-wider">— {review.name}</p>
                        </div>
                    ))}
                </div>
            </motion.section>
        </React.Fragment>
    );
};

export default ProductDetail;
