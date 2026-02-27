const mongoose = require('mongoose');

const partnerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a partner name'],
        trim: true,
    },
    type: {
        type: String,
        enum: ['Customer', 'Supplier'],
        required: [true, 'Please specify the partner type (Customer/Supplier)'],
    },
    contactPerson: {
        type: String,
        required: [true, 'Please add a contact person name'],
    },
    email: {
        type: String,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email',
        ],
    },
    phone: {
        type: String,
        required: [true, 'Please add a contact phone number'],
    },
    address: {
        street: String,
        city: String,
        state: String,
        zip: String,
        country: String,
    },
    description: String,
}, {
    timestamps: true,
});

module.exports = mongoose.model('Partner', partnerSchema);
