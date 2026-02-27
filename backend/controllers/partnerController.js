const Partner = require('../models/Partner');

// @desc    Get all partners
// @route   GET /api/partners
// @access  Private
exports.getPartners = async (req, res, next) => {
    try {
        const { type } = req.query;
        const query = type ? { type } : {};
        const partners = await Partner.find(query);
        res.status(200).json({ success: true, count: partners.length, data: partners });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single partner
// @route   GET /api/partners/:id
// @access  Private
exports.getPartner = async (req, res, next) => {
    try {
        const partner = await Partner.findById(req.params.id);
        if (!partner) {
            return res.status(404).json({ message: 'Partner not found' });
        }
        res.status(200).json({ success: true, data: partner });
    } catch (err) {
        next(err);
    }
};

// @desc    Create new partner
// @route   POST /api/partners
// @access  Private (Admin, Sales, Purchase)
exports.createPartner = async (req, res, next) => {
    try {
        const partner = await Partner.create(req.body);
        res.status(201).json({ success: true, data: partner });
    } catch (err) {
        next(err);
    }
};

// @desc    Update partner
// @route   PUT /api/partners/:id
// @access  Private (Admin, Sales, Purchase)
exports.updatePartner = async (req, res, next) => {
    try {
        let partner = await Partner.findById(req.params.id);
        if (!partner) {
            return res.status(404).json({ message: 'Partner not found' });
        }
        partner = await Partner.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        res.status(200).json({ success: true, data: partner });
    } catch (err) {
        next(err);
    }
};

// @desc    Delete partner
// @route   DELETE /api/partners/:id
// @access  Private (Admin)
exports.deletePartner = async (req, res, next) => {
    try {
        const partner = await Partner.findById(req.params.id);
        if (!partner) {
            return res.status(404).json({ message: 'Partner not found' });
        }
        await partner.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        next(err);
    }
};
