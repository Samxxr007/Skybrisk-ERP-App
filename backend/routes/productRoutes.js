const express = require('express');
const {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
} = require('../controllers/productController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect); // All routes protected

router
    .route('/')
    .get(getProducts)
    .post(authorize('Admin', 'Inventory'), createProduct);

router
    .route('/:id')
    .get(getProduct)
    .put(authorize('Admin', 'Inventory'), updateProduct)
    .delete(authorize('Admin'), deleteProduct);

module.exports = router;
