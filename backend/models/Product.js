const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a product title'],
    trim: true,
  },
  sku: {
    type: String,
    required: [true, 'Please add an SKU'],
    unique: true,
    trim: true,
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
  },
  stock: {
    type: Number,
    required: [true, 'Please add stock quantity'],
    default: 0,
  },
  reorderLevel: {
    type: Number,
    required: [true, 'Please add a reorder level'],
    default: 10,
  },
  description: {
    type: String,
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Product', productSchema);
