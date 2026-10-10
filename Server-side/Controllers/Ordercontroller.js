const order = require('../Models/Orderschema');

const saveOrder = async (req, res) => {
    try {
        const { userId, productId, amount } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({
                status: 400,
                message: 'userId and productId are required'
            });
        }

        const one = new order({
            userId,
            productId,
            amount: Number(amount) || 0
        });

        const order1 = await one.save();
        return res.status(200).json({
            status: 200,
            message: 'order successfully',
            data: order1
        });
    } catch (err) {
        console.error('Error saving order:', err);
        return res.status(500).json({
            status: 500,
            message: 'Error saving order',
            error: err.message
        });
    }
};

const findOrder = async (req, res) => {
    try {
        const two = await order.find({ userId: req.params.userId }).populate("userId productId");

        return res.status(200).json({
            status: 200,
            data: two || [],
            message: 'Order fetch successfully'
        });
    } catch (err) {
        console.error('Error finding orders:', err);
        return res.status(500).json({
            status: 500,
            message: 'Internal server error',
            error: err.message
        });
    }
};

const findAllOrders = async (req, res) => {
    try {
        const viewOrder = await order.find({}).populate("userId productId");

        return res.status(200).json({
            status: 200,
            data: viewOrder || [],
            message: 'Order fetched successfully'
        });
    } catch (err) {
        console.error('Error finding orders:', err);
        return res.status(500).json({
            status: 500,
            message: 'Error finding Orders',
            error: err.message
        });
    }
};

const userFindAllOrders = async (req, res) => {
    try {
        const { userId } = req.params;
        const fullOrder = await order.find({ userId }).populate("userId productId");

        return res.status(200).json({
            status: 200,
            message: "Order fetching successfully",
            data: fullOrder || []
        });
    } catch (err) {
        console.error('Error finding user orders:', err);
        return res.status(500).json({
            status: 500,
            message: "Error finding orders",
            error: err.message
        });
    }
};

const oneOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const viewOneOrder = await order.findById(id).populate("userId productId");

        if (!viewOneOrder) {
            return res.status(404).json({
                status: 404,
                message: "Order not found"
            });
        }

        return res.status(200).json({
            status: 200,
            message: "Order found successfully",
            data: viewOneOrder
        });
    } catch (err) {
        console.error('Error finding order:', err);
        return res.status(500).json({
            status: 500,
            message: 'Error finding Order',
            error: err.message
        });
    }
};

module.exports = { saveOrder, findOrder, findAllOrders, userFindAllOrders, oneOrder };
