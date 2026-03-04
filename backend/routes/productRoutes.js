import express from 'express';
import { check } from 'express-validator';
import {
    getProducts,
    getProductById,
    deleteProduct,
    createProduct,
    updateProduct,
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Update product validation — only validates fields when present
const updateProductValidation = [
    check('price')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('Price must be a non-negative number'),
    check('stock')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Stock must be a non-negative integer'),
];

router.route('/').get(getProducts).post(protect, admin, createProduct);
router
    .route('/:id')
    .get(getProductById)
    .delete(protect, admin, deleteProduct)
    .put(protect, admin, updateProductValidation, updateProduct);

export default router;
