const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"users"
    },
  
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"products"
    },

    amount:{
        type:Number,
        required:true
    }
}, { timestamps: true });

module.exports = mongoose.model('orders', orderSchema);
