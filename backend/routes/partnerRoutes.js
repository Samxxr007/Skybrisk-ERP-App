const express = require('express');
const {
    getPartners,
    getPartner,
    createPartner,
    updatePartner,
    deletePartner,
} = require('../controllers/partnerController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect); // All routes protected

router
    .route('/')
    .get(getPartners)
    .post(authorize('Admin', 'Sales', 'Purchase'), createPartner);

router
    .route('/:id')
    .get(getPartner)
    .put(authorize('Admin', 'Sales', 'Purchase'), updatePartner)
    .delete(authorize('Admin'), deletePartner);

module.exports = router;
