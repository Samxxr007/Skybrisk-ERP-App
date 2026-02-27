const express = require('express');
const {
    getGRNs,
    getGRN,
    createGRN,
    deleteGRN,
} = require('../controllers/grnController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router
    .route('/')
    .get(getGRNs)
    .post(authorize('Admin', 'Inventory', 'Purchase'), createGRN);

router
    .route('/:id')
    .get(getGRN)
    .delete(authorize('Admin'), deleteGRN);

module.exports = router;
