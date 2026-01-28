const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true,
    },

    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'products',
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
        min: 1,
        default: 1,
    },
    price: {
        type: Number,
        required: true,
    },
}

    // totalPrice:{
    //     type:Number,
    //     default:0,
    // },

    // totalItems:{
    //     type:Number,
    //     default:0,
    // },

    // {timestamps:true}
);

module.exports = new mongoose.model("Cart", cartSchema);