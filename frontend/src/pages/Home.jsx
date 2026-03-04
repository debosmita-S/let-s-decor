import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useProductStore } from '../store/productStore';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';

const Home = () => {
    const { products, loading, error, fetchProducts } = useProductStore();
    const [sortBy, setSortBy] = useState('featured');
    const location = useLocation();

    // Determine page title based on URL parameters or path
    const queryParams = new URLSearchParams(location.search);
    const categoryParam = queryParams.get('category');
    const subcategoryParam = queryParams.get('subcategory');
    const searchParam = queryParams.get('search');
    const isHome = location.pathname === '/';
    const pageTitle = searchParam
        ? `Results for "${searchParam}"`
        : subcategoryParam
            ? subcategoryParam
            : (categoryParam ? categoryParam : (isHome ? 'Home' : 'All Products'));

    useEffect(() => {
        const filters = {};
        if (categoryParam) filters.category = categoryParam;
        if (subcategoryParam) filters.subcategory = subcategoryParam;
        if (searchParam) filters.search = searchParam;
        fetchProducts(filters);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.search]);

    // Sort products based on selected option
    const sortedProducts = [...products].sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'alphabetical') return a.name.localeCompare(b.name);
        if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
        return 0; // featured
    });

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <span className="w-8 h-8 border-2 border-gray-200 border-t-black rounded-full animate-spin"></span>
            </div>
        );
    }

    if (error) {
        return <div className="text-red-500 text-center h-[60vh] flex items-center justify-center">{error}</div>;
    }

    // Mock data for the Category Carousel ensuring high-quality images
    const categories = [
        { name: "Bedding", img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80" },
        { name: "Furnishings", img: "/images/dining.png" },
        { name: "Kitchen", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&q=80" },
        { name: "Dining", img: "/images/furnishings.jpg" },
        { name: "Decor", img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&q=80" },
        { name: "Kids & Children", img: "https://images.unsplash.com/photo-1540479859555-17af45c78602?w=400&q=80" },
        { name: "Organisers", img: "/images/organisers.png" },
        { name: "Bath", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=80" }
    ];

    return (
        <div className="w-full flex flex-col gap-6 pb-20 mt-2">

            {/* Breadcrumb & Title */}
            <div className="px-4 md:px-0">
                <div className="text-xs text-gray-500 mb-2 font-medium">
                    Home {pageTitle !== 'Home' && '> '}
                    {pageTitle !== 'Home' && <span className="text-gray-900">{pageTitle}</span>}
                </div>
                <h1 className="text-2xl font-bold text-gray-900 capitalize">
                    {pageTitle !== 'Home' ? pageTitle : 'Our Collection'}
                </h1>
            </div>

            {/* Circular Category Carousel */}
            <section className="w-full overflow-x-auto hide-scrollbar pb-2 px-4 md:px-0">
                <div className="flex gap-6 min-w-max">
                    {categories.map((cat, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-3 cursor-pointer group">
                            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[2rem] overflow-hidden bg-white p-1 border-2 border-transparent group-hover:border-brand-coral transition-colors shadow-sm">
                                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover rounded-[1.8rem]" />
                            </div>
                            <span className="text-xs font-medium text-gray-700 text-center max-w-[120px]">{cat.name}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Filter & Sort Bar */}
            <div className="sticky top-[110px] z-40 px-4 md:px-0 mb-4">
                <section className="bg-brand-blue py-3 px-4 md:px-6 flex items-center justify-between gap-4 overflow-x-auto hide-scrollbar shadow-[0_4px_20px_rgba(130,200,229,0.25)] rounded-2xl border border-brand-blue">
                    <div className="flex items-center gap-3 min-w-max">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                            Filters
                        </button>

                        <select className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium outline-none cursor-pointer">
                            <option value="">Product Type</option>
                            <option value="vases">Vases & Bowls</option>
                            <option value="sculptures">Sculptures</option>
                            <option value="mugs">Mugs & Cups</option>
                            <option value="baskets">Baskets & Organisers</option>
                        </select>
                        <select className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium outline-none cursor-pointer">
                            <option value="">Material</option>
                            <option value="ceramic">Ceramic & Clay</option>
                            <option value="glass">Glass</option>
                            <option value="metal">Metal & Brass</option>
                            <option value="wood">Wood & Rattan</option>
                        </select>
                        <select className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium outline-none cursor-pointer">
                            <option value="">Set & Pieces</option>
                            <option value="1">Single Piece</option>
                            <option value="2">Set of 2</option>
                            <option value="3+">Set of 3 or more</option>
                        </select>
                    </div>

                    <div className="min-w-max ml-auto pl-4 border-l border-gray-300 block">
                        <select
                            className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium outline-none cursor-pointer w-48"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="featured">Sort By: Featured</option>
                            <option value="alphabetical">Alphabetically: A-Z</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="newest">Newest Arrivals</option>
                        </select>
                    </div>
                </section>
            </div>

            {/* Product Grid */}
            <section className="px-4 md:px-0">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12">
                    {sortedProducts.map((product, index) => (
                        <ProductCard key={product._id} product={product} index={index} />
                    ))}
                    {sortedProducts.length === 0 && (
                        <p className="text-gray-500 col-span-full py-20 font-light text-center">No products found.</p>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home;
