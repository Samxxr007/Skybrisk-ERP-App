const GRN = require('../models/GRN');
const Order = require('../models/Order');

// @desc    Get all GRNs
// @route   GET /api/grn
// @access  Private
exports.getGRNs = async (req, res, next) => {
    try {
        const grns = await GRN.find()
            .populate('purchaseOrder', 'orderNumber')
            .populate('supplier', 'name')
            .sort('-createdAt');
        res.status(200).json({ success: true, count: grns.length, data: grns });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single GRN
// @route   GET /api/grn/:id
// @access  Private
exports.getGRN = async (req, res, next) => {
    try {
        const grn = await GRN.findById(req.params.id)
            .populate('purchaseOrder', 'orderNumber')
            .populate('supplier', 'name email phone')
            .populate('items.product', 'title sku');

        if (!grn) {
            return res.status(404).json({ message: 'GRN not found' });
        }
        res.status(200).json({ success: true, data: grn });
    } catch (err) {
        next(err);
    }
};

// @desc    Create new GRN
// @route   POST /api/grn
// @access  Private (Admin, Inventory, Purchase)
exports.createGRN = async (req, res, next) => {
    try {
        const { purchaseOrder, supplier, items, remarks } = req.body;

        // Generate GRN number
        const count = await GRN.countDocuments();
        const grnNumber = `GRN-${Date.now().toString().slice(-6)}-${count + 1}`;

        const grn = await GRN.create({
            grnNumber,
            purchaseOrder,
            supplier,
            items,
            remarks
        });

        // Optionally update the Purchase Order status
        await Order.findByIdAndUpdate(purchaseOrder, { status: 'Processing' });

        // UPDATE INVENTORY: Increment stock for each item
        for (const item of items) {
            await Product.findByIdAndUpdate(item.product, {
                $inc: { stock: item.quantityReceived }
            });
        }

        res.status(201).json({ success: true, data: grn });
    } catch (err) {
        next(err);
    }
};

// @desc    Delete GRN
// @route   DELETE /api/grn/:id
// @access  Private (Admin only)
exports.deleteGRN = async (req, res, next) => {
    try {
        const grn = await GRN.findById(req.params.id);
        if (!grn) {
            return res.status(404).json({ message: 'GRN not found' });
        }
        await grn.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        next(err);
    }
};
