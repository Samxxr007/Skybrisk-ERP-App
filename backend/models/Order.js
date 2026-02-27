const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    orderNumber: {
        type: String,
        required: true,
        unique: true,
    },
    partner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Partner',
        required: [true, 'Please add a partner (customer or supplier)'],
    },
    type: {
        type: String,
        enum: ['Sales', 'Purchase'],
        required: [true, 'Please specify order type'],
    },
    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true,
            },
            title: String, // Snapshot of title at time of order
            quantity: {
                type: Number,
                required: [true, 'Please add quantity'],
                min: [1, 'Quantity must be at least 1'],
            },
            price: {
                type: Number,
                required: [true, 'Please add price'],
            },
        },
    ],
    totalAmount: {
        type: Number,
        required: true,
        default: 0,
    },
    status: {
        type: String,
        enum: ['Pending', 'Processing', 'Completed', 'Cancelled'],
        default: 'Pending',
    },
    orderDate: {
        type: Date,
        default: Date.now,
    },
    description: String,
}, {
    timestamps: true,
});

// Middleware to calculate totalAmount before saving
orderSchema.pre('save', function (next) {
    this.totalAmount = this.items.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
    next();
});

module.exports = mongoose.model('Order', orderSchema);
