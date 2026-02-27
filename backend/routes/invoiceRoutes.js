const express = require('express');
const {
    getInvoices,
    getInvoice,
    createInvoice,
    updateInvoice,
    deleteInvoice,
} = require('../controllers/invoiceController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router
    .route('/')
    .get(getInvoices)
    .post(authorize('Admin', 'Sales'), createInvoice);

router
    .route('/:id')
    .get(getInvoice)
    .put(authorize('Admin', 'Sales'), updateInvoice)
    .delete(authorize('Admin'), deleteInvoice);

module.exports = router;
