const Invoice = require('../models/Invoice');
const Order = require('../models/Order');

// @desc    Get all invoices
// @route   GET /api/invoices
// @access  Private
exports.getInvoices = async (req, res, next) => {
    try {
        const invoices = await Invoice.find()
            .populate('salesOrder', 'orderNumber')
            .populate('customer', 'name')
            .sort('-createdAt');
        res.status(200).json({ success: true, count: invoices.length, data: invoices });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single invoice
// @route   GET /api/invoices/:id
// @access  Private
exports.getInvoice = async (req, res, next) => {
    try {
        const invoice = await Invoice.findById(req.params.id)
            .populate('salesOrder', 'orderNumber items')
            .populate('customer', 'name email phone address');

        if (!invoice) {
            return res.status(404).json({ message: 'Invoice not found' });
        }
        res.status(200).json({ success: true, data: invoice });
    } catch (err) {
        next(err);
    }
};

// @desc    Create new invoice
// @route   POST /api/invoices
// @access  Private (Admin, Sales)
exports.createInvoice = async (req, res, next) => {
    try {
        const { salesOrder, customer, amount, dueDate } = req.body;

        // Generate Invoice number
        const count = await Invoice.countDocuments();
        const invoiceNumber = `INV-${Date.now().toString().slice(-6)}-${count + 1}`;

        const invoice = await Invoice.create({
            invoiceNumber,
            salesOrder,
            customer,
            amount,
            dueDate
        });

        // Update Sales Order status
        await Order.findByIdAndUpdate(salesOrder, { status: 'Completed' });

        // UPDATE INVENTORY: Decrement stock based on Sales Order items
        const order = await Order.findById(salesOrder);
        if (order) {
            for (const item of order.items) {
                await Product.findByIdAndUpdate(item.product, {
                    $inc: { stock: -item.quantity }
                });
            }
        }

        res.status(201).json({ success: true, data: invoice });
    } catch (err) {
        next(err);
    }
};

// @desc    Update invoice status/payment
// @route   PUT /api/invoices/:id
// @access  Private (Admin, Sales)
exports.updateInvoice = async (req, res, next) => {
    try {
        let invoice = await Invoice.findById(req.params.id);
        if (!invoice) {
            return res.status(404).json({ message: 'Invoice not found' });
        }

        invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({ success: true, data: invoice });
    } catch (err) {
        next(err);
    }
};

// @desc    Delete invoice
// @route   DELETE /api/invoices/:id
// @access  Private (Admin only)
exports.deleteInvoice = async (req, res, next) => {
    try {
        const invoice = await Invoice.findById(req.params.id);
        if (!invoice) {
            return res.status(404).json({ message: 'Invoice not found' });
        }
        await invoice.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        next(err);
    }
};
