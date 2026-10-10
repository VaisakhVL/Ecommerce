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
        default: true
    },
    image: {
        type: Object,
        required: true,
    }
}, { timestamps: true });

module.exports = mongoose.model('products', productSchema);