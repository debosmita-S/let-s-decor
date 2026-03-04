import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useProductStore } from '../store/productStore';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Pencil, Plus, X, Loader, Package } from 'lucide-react';

const ALL_CATEGORIES = [
    { label: 'Bedding', subs: ['Bedsheets', 'Comforters', 'Pillow Covers'] },
    { label: 'Furnishings', subs: ['Printed Cushions', 'Tufted Cushions', 'Floor Cushions', 'Cotton Throws', 'Knit Blankets', 'Curtains'] },
    { label: 'Kitchen', subs: ['Containers & Jars', 'Masala Boxes', 'Lunch Boxes', 'Pans & Grillpans', 'Kadhai & Wok', 'Cookware Sets', 'Air Fryer', 'Electric Kettle'] },
    { label: 'Dining', subs: ['Coffee Mugs', 'Juice Glasses', 'Flasks', 'Serving Bowls', 'Dinner Sets', 'Trays', 'Table Runners', 'Table Mats', 'Napkins'] },
    { label: 'Decor', subs: ['Table Lamps', 'Floor Lamps', 'String Lights', 'Paintings', 'Wall Art', 'Mirrors', 'Showpieces', 'Vases', 'Clocks'] },
    { label: 'Kids & Children', subs: ['Toys', 'Crib Bedding', 'Kids Bedsheets', 'Wall Art', 'Toy Baskets', 'Organisers'] },
    { label: 'Organisers', subs: ['Organisers', 'Wall Shelves', 'Laundry Baskets', 'Storage Boxes', 'Key Holders', 'Magazine Holders'] },
    { label: 'Bath', subs: ['Towels', 'Bath Mats', 'Accessories'] },
];

const EMPTY_FORM = {
    name: '', description: '', price: '', stock: '',
    category: '', subcategory: '', images: '',
};

const ProductModal = ({ product, onClose, onSaved, userInfo }) => {
    const isEdit = Boolean(product?._id);
    const [form, setForm] = useState(() => product
        ? { ...product, images: product.images.join(', '), price: String(product.price), stock: String(product.stock) }
        : EMPTY_FORM
    );
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const selectedCategory = ALL_CATEGORIES.find(c => c.label === form.category);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(f => ({ ...f, [name]: value, ...(name === 'category' ? { subcategory: '' } : {}) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSaving(true);
        try {
            const payload = {
                name: form.name,
                description: form.description,
                price: Number(form.price),
                stock: Number(form.stock),
                category: form.category,
                subcategory: form.subcategory,
                images: form.images.split(',').map(s => s.trim()).filter(Boolean),
            };
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            if (isEdit) {
                await axios.put(`/api/products/${product._id}`, payload, config);
            } else {
                await axios.post('/api/products', payload, config);
            }
            onSaved();
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setSaving(false);
        }
    };

    const inputCls = "w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all";
    const labelCls = "block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide";

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}
            >
                {/* Modal Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900">
                        {isEdit ? 'Edit Product' : 'Add New Product'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    {/* Name */}
                    <div>
                        <label className={labelCls}>Product Name *</label>
                        <input name="name" required value={form.name} onChange={handleChange} className={inputCls} placeholder="e.g. Spun Marble Table Lamp" />
                    </div>

                    {/* Description */}
                    <div>
                        <label className={labelCls}>Description *</label>
                        <textarea name="description" required value={form.description} onChange={handleChange} className={inputCls} rows={4} placeholder="A compelling product description..." />
                    </div>

                    {/* Price & Stock */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelCls}>Price (₹) *</label>
                            <input type="number" name="price" required min="0" value={form.price} onChange={handleChange} className={inputCls} placeholder="e.g. 5800" />
                        </div>
                        <div>
                            <label className={labelCls}>Stock Quantity</label>
                            <input type="number" name="stock" min="0" value={form.stock} onChange={handleChange} className={inputCls} placeholder="e.g. 25" />
                        </div>
                    </div>

                    {/* Category & Subcategory */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelCls}>Category *</label>
                            <select name="category" required value={form.category} onChange={handleChange} className={inputCls}>
                                <option value="">Select Category</option>
                                {ALL_CATEGORIES.map(c => (
                                    <option key={c.label} value={c.label}>{c.label}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className={labelCls}>Subcategory</label>
                            <select name="subcategory" value={form.subcategory} onChange={handleChange} className={inputCls} disabled={!selectedCategory}>
                                <option value="">Select Subcategory</option>
                                {selectedCategory?.subs.map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Images */}
                    <div>
                        <label className={labelCls}>Image URLs * <span className="normal-case font-normal text-gray-400">(comma-separated)</span></label>
                        <input name="images" required value={form.images} onChange={handleChange} className={inputCls} placeholder="https://... , https://..." />
                        {form.images.split(',')[0]?.trim() && (
                            <img src={form.images.split(',')[0].trim()} alt="Preview" className="mt-2 h-24 w-24 object-cover rounded-lg border border-gray-100" onError={e => e.target.style.display = 'none'} />
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 border border-gray-200 text-gray-700 rounded-xl py-2.5 font-medium hover:bg-gray-50 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={saving} className="flex-1 bg-black text-white rounded-xl py-2.5 font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
                            {saving ? <Loader size={16} className="animate-spin" /> : null}
                            {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Product'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

// ─── Main Admin Page ──────────────────────────────────────────────────────────
const Admin = () => {
    const { userInfo } = useAuthStore();
    const { products, fetchProducts, loading } = useProductStore();
    const navigate = useNavigate();

    const [modalProduct, setModalProduct] = useState(null); // null = closed, {} = new, {...} = edit
    const [modalOpen, setModalOpen] = useState(false);
    const [deleting, setDeleting] = useState(null);
    const [search, setSearch] = useState('');

    useEffect(() => {
        if (!userInfo || userInfo.role !== 'admin') {
            navigate('/');
        } else {
            fetchProducts();
        }
    }, [userInfo, navigate, fetchProducts]);

    const openCreate = () => { setModalProduct(null); setModalOpen(true); };
    const openEdit = (p) => { setModalProduct(p); setModalOpen(true); };
    const closeModal = () => setModalOpen(false);

    const handleSaved = () => {
        closeModal();
        fetchProducts();
    };

    const deleteHandler = async (id) => {
        if (!window.confirm('Permanently delete this product? This cannot be undone.')) return;
        setDeleting(id);
        try {
            await axios.delete(`/api/products/${id}`, {
                headers: { Authorization: `Bearer ${userInfo.token}` },
            });
            fetchProducts();
        } catch (err) {
            alert(err.response?.data?.message || err.message);
        } finally {
            setDeleting(null);
        }
    };

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto w-full">
            <AnimatePresence>
                {modalOpen && (
                    <ProductModal
                        product={modalProduct}
                        onClose={closeModal}
                        onSaved={handleSaved}
                        userInfo={userInfo}
                    />
                )}
            </AnimatePresence>

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Product Catalog</h1>
                    <p className="text-gray-500 text-sm mt-1">{products.length} products in database</p>
                </div>
                <button
                    onClick={openCreate}
                    className="bg-black text-white px-5 py-2.5 rounded-xl font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm shadow-sm"
                >
                    <Plus size={16} /> Add Product
                </button>
            </div>

            {/* Search Bar */}
            <div className="mb-5">
                <input
                    type="text"
                    placeholder="Search by name or category..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full max-w-sm border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-blue transition-all"
                />
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="flex justify-center py-20">
                        <span className="w-8 h-8 border-2 border-gray-200 border-t-black rounded-full animate-spin" />
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-3">
                        <Package size={40} strokeWidth={1.5} />
                        <p className="text-sm">{search ? 'No products matched your search.' : 'No products yet. Click "Add Product" to create one.'}</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                                    <th className="py-4 px-6 font-semibold w-14">Image</th>
                                    <th className="py-4 px-4 font-semibold">Name</th>
                                    <th className="py-4 px-4 font-semibold">Category</th>
                                    <th className="py-4 px-4 font-semibold">Subcategory</th>
                                    <th className="py-4 px-4 font-semibold">Price</th>
                                    <th className="py-4 px-4 font-semibold">Stock</th>
                                    <th className="py-4 px-6 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm divide-y divide-gray-50">
                                {filtered.map(p => (
                                    <tr key={p._id} className="hover:bg-gray-50/70 transition-colors">
                                        <td className="py-3 px-6">
                                            <img
                                                src={p.images[0]}
                                                alt={p.name}
                                                className="w-12 h-12 object-cover rounded-lg border border-gray-100"
                                                onError={e => { e.target.src = 'https://placehold.co/48x48?text=N/A'; }}
                                            />
                                        </td>
                                        <td className="py-3 px-4 font-medium text-gray-900 max-w-[200px]">
                                            <span className="line-clamp-2 leading-snug">{p.name}</span>
                                        </td>
                                        <td className="py-3 px-4 text-gray-600">{p.category}</td>
                                        <td className="py-3 px-4 text-gray-500 text-xs">
                                            {p.subcategory
                                                ? <span className="bg-brand-blue/20 text-blue-800 px-2 py-0.5 rounded-full">{p.subcategory}</span>
                                                : <span className="text-gray-300">—</span>}
                                        </td>
                                        <td className="py-3 px-4 font-medium text-gray-800">₹{p.price.toLocaleString('en-IN')}</td>
                                        <td className="py-3 px-4">
                                            <span className={`font-medium ${p.stock < 5 ? 'text-red-500' : p.stock < 15 ? 'text-amber-500' : 'text-green-600'}`}>
                                                {p.stock}
                                            </span>
                                        </td>
                                        <td className="py-3 px-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => openEdit(p)}
                                                    className="p-2 text-gray-500 hover:text-black hover:bg-gray-100 rounded-lg transition-colors"
                                                    title="Edit product"
                                                >
                                                    <Pencil size={15} />
                                                </button>
                                                <button
                                                    onClick={() => deleteHandler(p._id)}
                                                    disabled={deleting === p._id}
                                                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-40"
                                                    title="Delete product"
                                                >
                                                    {deleting === p._id ? <Loader size={15} className="animate-spin" /> : <Trash2 size={15} />}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Stats Footer */}
            <div className="flex gap-6 mt-6 text-sm text-gray-500">
                <span>Showing {filtered.length} of {products.length} products</span>
                <span>·</span>
                <span>{products.filter(p => p.stock < 5).length} low stock</span>
                <span>·</span>
                <span>{products.filter(p => p.stock === 0).length} out of stock</span>
            </div>
        </motion.div>
    );
};

export default Admin;
