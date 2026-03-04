import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, User, LogOut, Search } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';

// Enhanced Mock Categories with specific sub-categories and images per user request
const navCategories = [
    { name: 'Bedding', link: '/products?category=Bedding' },
    {
        name: 'Furnishings',
        link: '/products?category=Furnishings',
        megaMenu: [
            {
                title: 'CUSHION COVERS',
                links: ['Printed Cushions', 'Tufted Cushions', 'Solid Cushions']
            },
            {
                title: 'THROWS & BLANKETS',
                links: ['Cotton Throws', 'Knit Blankets', 'Fleece Blankets']
            },
            {
                title: 'ESSENTIALS',
                links: ['Cushion Fillers', 'Floor Cushions', 'Curtains']
            }
        ]
    },
    {
        name: 'Kitchen',
        link: '/products?category=Kitchen',
        megaMenu: [
            {
                title: 'STORAGE',
                links: ['Containers & Jars', 'Lunch Boxes', 'Masala Boxes']
            },
            {
                title: 'COOKWARE',
                links: ['Pans & Grillpans', 'Kadhai & Wok', 'Cookware Sets']
            },
            {
                title: 'APPLIANCES',
                links: ['Mixer Grinder', 'Electric Kettle', 'Air Fryer']
            }
        ]
    },
    {
        name: 'Dining',
        link: '/products?category=Dining',
        megaMenu: [
            {
                title: 'DRINKWARE',
                links: ['Coffee Mugs', 'Juice Glasses', 'Flasks']
            },
            {
                title: 'SERVEWARE',
                links: ['Serving Bowls', 'Dinner Sets', 'Trays']
            },
            {
                title: 'LINENS',
                links: ['Table Runners', 'Table Mats', 'Napkins']
            }
        ]
    },
    {
        name: 'Decor',
        link: '/products?category=Decor',
        megaMenu: [
            {
                title: 'LIGHTING',
                links: [
                    { label: 'Table Lamps', sub: 'Table Lamps' },
                    { label: 'Floor Lamps', sub: 'Floor Lamps' },
                    { label: 'String Lights', sub: 'String Lights' },
                ]
            },
            {
                title: 'WALL DECOR',
                links: [
                    { label: 'Paintings', sub: 'Paintings' },
                    { label: 'Wall Art', sub: 'Wall Art' },
                    { label: 'Mirrors', sub: 'Mirrors' },
                ]
            },
            {
                title: 'ACCENTS',
                links: [
                    { label: 'Showpieces', sub: 'Showpieces' },
                    { label: 'Vases', sub: 'Vases' },
                    { label: 'Clocks', sub: 'Clocks' },
                ]
            }
        ]
    },
    {
        name: 'Kids & Children',
        link: '/products?category=Kids%20%26%20Children',
        megaMenu: [
            {
                title: 'FURNISHINGS',
                links: ['Crib Bedding', 'Kids Bedsheets', 'Rugs']
            },
            {
                title: 'ACCESSORIES',
                links: ['Kids Clocks', 'Wall Art', 'Toys']
            },
            {
                title: 'STORAGE',
                links: ['Toy Baskets', 'Organisers']
            }
        ]
    },
    {
        name: 'Organisers',
        link: '/products?category=Organisers',
        megaMenu: [
            {
                title: 'RACKS & SHELVES',
                links: ['Wall Shelves', 'Kitchen Racks']
            },
            {
                title: 'BASKETS',
                links: ['Laundry Baskets', 'Storage Boxes']
            },
            {
                title: 'HOLDERS',
                links: ['Key Holders', 'Magazine Holders']
            }
        ]
    },
    { name: 'Bath', link: '/products?category=Bath' }
];

const Navbar = () => {
    const { userInfo, logout } = useAuthStore();
    const { cartItems } = useCartStore();
    const [activeMegaMenu, setActiveMegaMenu] = useState(null);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    // Keep the search input in sync with the current URL ?search= param
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        setSearchQuery(params.get('search') || '');
    }, [location.search]);

    const handleSearch = () => {
        const q = searchQuery.trim();
        if (q) {
            navigate(`/products?search=${encodeURIComponent(q)}`);
        } else {
            navigate('/products');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const cartCount = cartItems.reduce((acc, item) => acc + Number(item.qty), 0);

    return (
        <div
            className="bg-brand-beige sticky top-0 z-50 border-b border-gray-300 shadow-sm"
            onMouseLeave={() => setActiveMegaMenu(null)}
        >
            {/* Top Bar - Branding and Actions */}
            <nav className="px-6 lg:px-12 py-2 flex flex-col md:flex-row justify-between items-center gap-4">
                <Link to="/" className="text-3xl font-bold tracking-tight text-gray-900 flex items-center group">
                    <img src="/images/logo.png" alt="Logo" className="h-14 w-auto object-contain mix-blend-darken scale-[1.7] origin-center -ml-2" />
                    <span style={{ fontFamily: "'Dancing Script', cursive", fontSize: "2.6rem" }} className="text-brand-blue leading-none mt-1 animate-reveal-loop ml-8">Let's Decor</span>
                </Link>

                <div className="w-full md:w-1/3 relative">
                    <input
                        type="text"
                        placeholder="Search for Showpieces, Decor..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        className="w-full bg-white rounded-full py-2.5 pl-6 pr-12 text-sm outline-none focus:ring-2 focus:ring-brand-blue transition-all"
                    />
                    <button
                        onClick={handleSearch}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-blue transition-colors p-1"
                        aria-label="Search"
                    >
                        <Search size={17} />
                    </button>
                </div>

                <div className="flex items-center gap-6">
                    {userInfo ? (
                        <div className="flex items-center gap-4 border-gray-200">
                            <Link to="/profile" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-brand-coral transition-colors group">
                                <User size={20} className="stroke-[1.5] group-hover:stroke-black transition-colors" />
                                {userInfo.name.split(' ')[0]}
                            </Link>
                            <button onClick={handleLogout} className="text-gray-600 hover:text-red-500 transition-colors">
                                <LogOut size={20} className="stroke-[1.5]" />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-brand-coral transition-colors">
                            <User size={20} className="stroke-[1.5]" />
                            Sign In
                        </Link>
                    )}

                    <Link to="/cart" className="relative text-gray-700 hover:text-brand-coral transition-colors flex items-center gap-1">
                        <ShoppingBag size={22} className="stroke-[1.5]" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1.5 -right-2 bg-brand-coral text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>
            </nav>

            {/* Bottom Bar - Categories Navigation */}
            <div className="w-full bg-[#82C8E5] overflow-x-auto hide-scrollbar px-6 lg:px-12 py-3">
                <div className="flex items-center gap-8 text-sm font-medium text-gray-800 min-w-max">
                    {navCategories.map((cat, index) => (
                        <div
                            key={index}
                            onMouseEnter={() => setActiveMegaMenu(cat.megaMenu ? index : null)}
                        >
                            <Link
                                to={cat.link}
                                className={`hover:text-black transition-colors whitespace-nowrap ${cat.name === 'Decor' ? 'text-black font-semibold' : ''}`}
                            >
                                {cat.name}
                            </Link>
                        </div>
                    ))}

                    {/* Return/Exchange Button */}
                    <div className="flex items-center gap-6 ml-auto pl-6 border-l border-brand-blue/30">
                        <button
                            onClick={() => setShowAuthModal(true)}
                            className="bg-brand-coral text-white px-5 py-2 rounded-full font-bold hover:opacity-90 transition-opacity shadow-sm whitespace-nowrap"
                        >
                            Return/Exchange
                        </button>
                        <a href="mailto:hello@letsdecor.in" className="hover:text-white transition-colors whitespace-nowrap text-gray-700">
                            help@letsdecor.in
                        </a>
                    </div>
                </div>
            </div>

            {/* Mega Menu Dropdown */}
            {activeMegaMenu !== null && navCategories[activeMegaMenu]?.megaMenu && (
                <div
                    className="absolute left-0 top-full w-full bg-brand-beige border-t border-brand-blue/20 shadow-xl py-8 px-6 lg:px-12"
                    onMouseEnter={() => setActiveMegaMenu(activeMegaMenu)}
                >
                    <div className="flex gap-12 w-full flex-wrap justify-start max-w-7xl mx-auto">
                        {navCategories[activeMegaMenu].megaMenu.map((column, colIndex) => (
                            <div key={colIndex} className="flex flex-col gap-4 min-w-[140px]">
                                {/* Title */}
                                {column.title ? (
                                    <h4 className="text-[11px] font-bold tracking-widest text-gray-900 uppercase">
                                        {column.title}
                                    </h4>
                                ) : (
                                    // Filler for columns without titles to align them perfectly
                                    <div className="h-[16.5px]"></div>
                                )}

                                {/* Links List */}
                                <ul className="flex flex-col gap-3">
                                    {column.links.map((link, linkIndex) => {
                                        const isObj = typeof link === 'object';
                                        const label = isObj ? link.label : link;
                                        const href = isObj
                                            ? `/products?category=${encodeURIComponent(navCategories[activeMegaMenu].name)}&subcategory=${encodeURIComponent(link.sub)}`
                                            : `/products?category=${encodeURIComponent(label)}`;
                                        return (
                                            <li key={linkIndex}>
                                                <Link to={href} className="text-[13px] text-gray-500 hover:text-brand-coral hover:underline transition-all whitespace-nowrap">
                                                    {label}
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* OTP Auth Modal */}
            {showAuthModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-[24px] w-full max-w-[420px] overflow-hidden relative shadow-2xl flex flex-col">

                        {/* Modal Header */}
                        <div className="bg-brand-primary py-6 px-8 flex justify-center items-center relative">
                            <span className="text-4xl font-black tracking-tight text-gray-900">Let's Decor</span>

                            <button
                                onClick={() => setShowAuthModal(false)}
                                className="absolute top-4 right-4 bg-white rounded-full p-1 shadow-sm hover:bg-gray-100 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-8 flex flex-col items-center flex-grow">
                            <h2 className="text-xl font-bold text-gray-900 mb-1">Get started</h2>
                            <p className="text-sm text-gray-500 mb-6">Provide your mobile number to continue</p>

                            <div className="w-full flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:border-brand-coral focus-within:ring-1 focus-within:ring-brand-coral transition-all">
                                <div className="bg-gray-50 px-4 py-3 border-r border-gray-300 flex items-center gap-2">
                                    <span className="text-lg">🇮🇳</span>
                                    <span className="text-gray-700 font-medium">+91</span>
                                </div>
                                <input
                                    type="tel"
                                    placeholder="10-digit mobile number"
                                    className="flex-1 py-3 px-4 outline-none text-gray-900 placeholder:text-gray-400"
                                    maxLength={10}
                                />
                            </div>

                            <p className="text-[11px] text-gray-500 mt-6 text-center leading-relaxed">
                                ⓘ By proceeding, you agree to our <Link to="/terms" onClick={() => setShowAuthModal(false)} className="font-semibold text-gray-700 hover:text-brand-coral hover:underline">Terms & conditions</Link> and <Link to="/privacy-policy" onClick={() => setShowAuthModal(false)} className="font-semibold text-gray-700 hover:text-brand-coral hover:underline">Privacy policy</Link>
                            </p>
                        </div>

                        {/* Modal Footer */}
                        <div className="bg-gray-50 border-t border-gray-100 py-4 pb-6 px-8 flex justify-center items-center">
                            <span className="text-[10px] text-gray-400 font-medium tracking-wide flex items-center gap-1.5">
                                Powered by <span className="font-bold text-gray-600">SecureAuth</span>
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;
