// Product Validation
function validateProduct(req, res, next) {

    const { productName, price, category, stock } = req.body;

    if (!productName || !price || !category || !stock) {
        return res.status(400).json({
            message: "All product fields are required"
        });
    }

    next();
}


// Category Validation
function validateCategory(req, res, next) {

    const { categoryName } = req.body;

    if (!categoryName) {
        return res.status(400).json({
            message: "Category name is required"
        });
    }

    next();
}


// Order Validation
function validateOrder(req, res, next) {

    const { productId, quantity, totalPrice } = req.body;

    if (!productId || !quantity || !totalPrice) {
        return res.status(400).json({
            message: "All order fields are required"
        });
    }

    next();
}

module.exports = {
    validateProduct,
    validateCategory,
    validateOrder
};