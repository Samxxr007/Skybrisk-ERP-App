const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
    invoiceNumber: {
        type: String,
        required: true,
        unique: true,
    },
    salesOrder: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order',
        required: [true, 'Please reference a Sales Order'],
    },
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Partner',
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    dueDate: {
        type: Date,
        required: true,
    },
    paymentStatus: {
        type: String,
        enum: ['Unpaid', 'Partial', 'Paid'],
        default: 'Unpaid',
    },
    status: {
        type: String,
        enum: ['Draft', 'Sent', 'Paid', 'Cancelled'],
        default: 'Draft',
    }
}, {
    timestamps: true,
});

module.exports = mongoose.model('Invoice', invoiceSchema);
