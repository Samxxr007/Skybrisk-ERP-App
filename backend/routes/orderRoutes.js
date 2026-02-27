const express = require('express');
const {
    getOrders,
    getOrder,
    createOrder,
    updateOrderStatus,
    deleteOrder,
} = require('../controllers/orderController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect); // All routes protected

router
    .route('/')
    .get(getOrders)
    .post(authorize('Admin', 'Sales', 'Purchase'), createOrder);

router
    .route('/:id')
    .get(getOrder)
    .delete(authorize('Admin'), deleteOrder);

router
    .route('/:id/status')
    .put(authorize('Admin', 'Sales', 'Purchase'), updateOrderStatus);

module.exports = router;
