const cart = require("../Models/Cartschema");

const saveCart = async (req, res) => {
    try {
        const { productId, userId, quantity, price } = req.body;

        if (!productId || !userId) {
            return res.status(400).json({
                status: 400,
                message: "productId and userId are required"
            });
        }

        const findCarts = await cart.findOne({
            productId: productId,
            userId: userId
        });

        if (findCarts) {
            // Update quantity if already existing in cart
            findCarts.quantity = (findCarts.quantity || 1) + (Number(quantity) || 1);
            if (price) findCarts.price = Number(price);
            const updated = await findCarts.save();
            return res.status(200).json({
                success: true,
                status: 200,
                message: "Cart updated successfully",
                data: updated
            });
        }

        const cartsSave = new cart({
            productId: productId,
            userId: userId,
            quantity: Number(quantity) || 1,
            price: Number(price) || 0
        });

        const cartSaving = await cartsSave.save();
        return res.status(200).json({
            success: true,
            status: 200,
            message: "Your cart saved successfully",
            data: cartSaving
        });
    } catch (err) {
        console.error('Error saving cart:', err);
        return res.status(500).json({
            status: 500,
            message: 'Error saving cart',
            error: err.message
        });
    }
};

const fetchCart = async (req, res) => {
    try {
        const findAllCarts = await cart.find({ userId: req.params.id }).populate("productId");

        return res.status(200).json({
            status: 200,
            message: "Cart items fetched successfully",
            data: findAllCarts || []
        });
    } catch (err) {
        console.error('Error fetching carts:', err);
        return res.status(500).json({
            status: 500,
            message: 'Error fetching carts',
            error: err.message
        });
    }
};

const removeCart = async (req, res) => {
    try {
        const { cartId } = req.params;
        const removeOneCarts = await cart.findByIdAndDelete(cartId);

        if (!removeOneCarts) {
            return res.status(404).json({
                status: 404,
                message: 'Cart item not found'
            });
        }

        return res.status(200).json({
            status: 200,
            message: 'Cart deleted successfully',
            data: removeOneCarts
        });
    } catch (err) {
        console.error('Error deleting cart:', err);
        return res.status(500).json({
            status: 500,
            message: "Error deleting carts",
            error: err.message
        });
    }
};

module.exports = { saveCart, fetchCart, removeCart };