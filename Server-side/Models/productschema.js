const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    ProductName: {
        type: String,
        required: true,
    },
    Price: {
        type: Number,
        required: true,
    },
    Stock: {
        type: Number,
        required: true,
    },
    Category: {
        type: String,
        required: true
    },
    productstatus: {
        type: Boolean,
        required: true,
        enum:[true,false],
        default:true
    },
    image:{
        type: Object,
        required:true,
    }
});

module.exports = new mongoose.model('products', productSchema)