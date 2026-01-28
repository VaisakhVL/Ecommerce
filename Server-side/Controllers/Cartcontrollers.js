const cart = require("../Models/Cartschema");

const saveCart = async (req, res) => {
     const findCarts = await cart.findOne({
             productId: req.body.productId,
               userId: req.body.userId
        });
         
        if(findCarts){
            res.json({
                status:404,
                message:"Cart already existing "
            })
        }else{
    try {
        const cartsSave = new cart({
            productId: req.body.productId,
            userId: req.body.userId,
            quantity: req.body.quantity,
            price: req.body.price
        });

    const cartSaving = await cartsSave.save();
        res.json({
            success: true,
            status: 200,
            message: "Your cart saved successfully",
            data: cartSaving
        });
    }catch (err) {
        res.json({
            status: 500,
            message: 'Error saving cart',
            error: err.message
        });
    }
    } 
};

const fetchCart = async (req, res) => {
    try {
        const findAllCarts = await cart.find({ userId: req.params.id }).populate("productId");

        res.json({
            status: 200,
            message: "Cart items fetched successfully",
            data: findAllCarts
        });
    } catch (err) {
        res.json({
            status: 500,
            message: 'Error fetching carts',
            error: err.message
        });
    }
};

const removeCart = async (req, res) => {
    try {
        const {cartId} = req.params;
        const removeOneCarts = await cart.findByIdAndDelete({'_id':cartId});

        res.json({
            status: 200,
            message: 'Cart deleted successfully',
            data: removeOneCarts
        });
    } catch (err) {
        res.json({
            status: 500,
            message: "Error deleted carts",
            error: err.message
        });
    }
};







module.exports = { saveCart, fetchCart, removeCart }