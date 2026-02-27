const Product = require('../models/Product');
const Order = require('../models/Order');
const Partner = require('../models/Partner');
const Invoice = require('../models/Invoice');

// @desc    Get dashboard metrics
// @route   GET /api/dashboard/stats
// @access  Private
exports.getStats = async (req, res, next) => {
    try {
        const productCount = await Product.countDocuments();
        const customerCount = await Partner.countDocuments({ type: 'Customer' });
        const supplierCount = await Partner.countDocuments({ type: 'Supplier' });

        // Revenue from Paid Invoices
        const invoices = await Invoice.find({ status: 'Paid' });
        const totalRevenue = invoices.reduce((sum, inv) => sum + inv.amount, 0);

        // Stock value
        const products = await Product.find();
        const totalStockValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);

        // Recent orders
        const recentOrders = await Order.find()
            .populate('partner', 'name')
            .sort('-createdAt')
            .limit(5);

        res.status(200).json({
            success: true,
            data: {
                counts: {
                    products: productCount,
                    customers: customerCount,
                    suppliers: supplierCount,
                },
                financials: {
                    totalRevenue,
                    totalStockValue,
                },
                recentOrders
            }
        });
    } catch (err) {
        next(err);
    }
};
