import Product from '../models/Product.js';
import { validationResult } from 'express-validator';
import asyncHandler from '../middleware/asyncHandler.js';

// @desc    Fetch all products (with optional filtering)
// @route   GET /api/products?category=&subcategory=&search=
// @access  Public
export const getProducts = asyncHandler(async (req, res) => {
    const { category, subcategory, search } = req.query;
    const query = {};

    if (category) query.category = category;
    if (subcategory) query.subcategory = subcategory;
    if (search) query.name = { $regex: search, $options: 'i' };

    const products = await Product.find(query).sort({ createdAt: -1 });
    res.json(products);
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
export const getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (product) {
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = asyncHandler(async (req, res) => {
    const { name, description, price, images, category, subcategory, stock } = req.body;

    // --- Server-side validation ---
    if (!name || !name.trim()) {
        res.status(400);
        throw new Error('Product name is required.');
    }
    if (!description || !description.trim()) {
        res.status(400);
        throw new Error('Product description is required.');
    }
    if (price === undefined || isNaN(Number(price)) || Number(price) < 0) {
        res.status(400);
        throw new Error('A valid non-negative price is required.');
    }
    if (!category || !category.trim()) {
        res.status(400);
        throw new Error('A category is required.');
    }
    if (!images || !Array.isArray(images) || images.length === 0) {
        res.status(400);
        throw new Error('At least one product image URL is required.');
    }

    const product = new Product({
        name: name.trim(),
        description: description.trim(),
        price: Number(price),
        images,
        category: category.trim(),
        subcategory: subcategory ? subcategory.trim() : '',
        stock: stock !== undefined ? Number(stock) : 0,
        user: req.user._id,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { name, price, description, images, category, subcategory, stock } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404);
        throw new Error('Product not found');
    }

    // Apply updates only for fields that are explicitly provided in the body
    if (name !== undefined) product.name = name.trim();
    if (description !== undefined) product.description = description.trim();
    if (price !== undefined) product.price = Number(price);
    if (images !== undefined) product.images = images;
    if (category !== undefined) product.category = category.trim();
    if (subcategory !== undefined) product.subcategory = subcategory.trim();
    if (stock !== undefined) product.stock = Number(stock);

    const updatedProduct = await product.save();
    res.json(updatedProduct);
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404);
        throw new Error('Product not found');
    }

    await Product.deleteOne({ _id: product._id });
    res.json({ message: 'Product removed successfully.' });
});
