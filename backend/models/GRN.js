const mongoose = require('mongoose');

const grnSchema = new mongoose.Schema({
    grnNumber: {
        type: String,
        required: true,
        unique: true,
    },
    purchaseOrder: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order',
        required: [true, 'Please reference a Purchase Order'],
    },
    supplier: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Partner',
        required: true,
    },
    receivedDate: {
        type: Date,
        default: Date.now,
    },
    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true,
            },
            quantityReceived: {
                type: Number,
                required: true,
                min: 1,
            },
        }
    ],
    remarks: String,
}, {
    timestamps: true,
});

module.exports = mongoose.model('GRN', grnSchema);
