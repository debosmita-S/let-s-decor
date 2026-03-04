import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProductCard = ({ product, index }) => {
    // Generate some mock tags based on index to mimic Vaaree
    const isBestseller = index % 3 === 1;
    const isDeal = index % 3 === 2;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="group cursor-pointer flex flex-col gap-3"
        >
            <Link to={`/products/${product._id}`} className="block relative aspect-[4/5] overflow-hidden rounded-xl bg-white shadow-sm border border-gray-100">
                <img
                    src={product.images && product.images.length > 0 ? product.images[0] : 'https://placehold.co/400x500/eaeaea/a3a3a3?text=No+Image'}
                    alt={product.name}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />

                {/* Marketing Tags */}
                {isBestseller && (
                    <div className="absolute top-2 left-2 bg-brand-blue text-gray-900 px-2.5 py-1 text-[10px] font-bold tracking-wider rounded-sm uppercase shadow-[0_2px_10px_rgba(130,200,229,0.3)]">
                        Bestseller
                    </div>
                )}
                {isDeal && (
                    <div className="absolute top-2 left-2 bg-brand-primary text-gray-900 px-2.5 py-1 text-[10px] font-bold tracking-wider rounded-sm uppercase shadow-[0_2px_10px_rgba(255,235,59,0.3)]">
                        Deal Of The Day
                    </div>
                )}

                {product.stock === 0 && (
                    <div className="absolute top-2 right-2 bg-white/95 px-3 py-1 text-[10px] font-bold rounded-sm text-gray-900 shadow-sm">
                        Sold Out
                    </div>
                )}
            </Link>

            <Link to={`/products/${product._id}`} className="flex flex-col gap-1 px-1 mt-1">
                <h3 className="font-semibold text-gray-900 text-sm truncate">{product.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                    <p className="text-gray-900 font-bold text-lg leading-none">₹{product.price.toLocaleString('en-IN')}</p>
                    <p className="text-gray-400 text-xs line-through">₹{(product.price * 1.4).toLocaleString('en-IN')}</p>
                    <p className="text-brand-coral font-bold text-[11px] ml-auto uppercase tracking-wide">Free Delivery</p>
                </div>
            </Link>
        </motion.div>
    );
};

export default ProductCard;
