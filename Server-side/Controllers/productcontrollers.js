const product = require('../Models/productschema');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '../upload');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    },
});

const upload = multer({ storage: storage }).single('image');

const saveProduct = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                status: 400,
                message: 'Product image is required'
            });
        }

        const newProduct = new product({
            ProductName: req.body.ProductName || req.body.name,
            Price: Number(req.body.Price || req.body.price),
            Stock: Number(req.body.Stock || req.body.stock),
            Category: req.body.Category || req.body.category,
            productstatus: true,
            image: req.file
        });

        const savedProduct = await newProduct.save();

        return res.status(200).json({
            success: true,
            status: 200,
            message: 'Product saved successfully',
            data: savedProduct
        });
    } catch (err) {
        console.error('Error saving product:', err);
        return res.status(500).json({
            success: false,
            status: 500,
            message: 'Error saving product',
            error: err.message
        });
    }
};

const findProduct = async (req, res) => {
    try {
        const products = await product.find({ productstatus: true });

        return res.status(200).json({
            status: 200,
            data: products || [],
            message: 'Product fetched successfully'
        });
    } catch (err) {
        console.error('Error finding products:', err);
        return res.status(500).json({
            status: 500,
            message: 'Error finding products',
            error: err.message
        });
    }
};

const oneProductFind = async (req, res) => {
    try {
        const { name } = req.body;
        const product1 = await product.findOne({
            ProductName: name
        });
        if (!product1) {
            return res.status(404).json({
                status: 404,
                message: 'Product not found'
            });
        }
        return res.status(200).json({
            status: 200,
            message: 'Product found successfully',
            data: product1
        });
    } catch (err) {
        console.error('error finding products', err);
        return res.status(500).json({
            status: 500,
            message: 'error finding products',
            error: err.message
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedData = {};
        if (req.body.ProductName !== undefined) updatedData.ProductName = req.body.ProductName;
        else if (req.body.name !== undefined) updatedData.ProductName = req.body.name;

        if (req.body.Price !== undefined) updatedData.Price = Number(req.body.Price);
        else if (req.body.price !== undefined) updatedData.Price = Number(req.body.price);

        if (req.body.Stock !== undefined) updatedData.Stock = Number(req.body.Stock);
        else if (req.body.stock !== undefined) updatedData.Stock = Number(req.body.stock);

        if (req.body.Category !== undefined) updatedData.Category = req.body.Category;
        else if (req.body.category !== undefined) updatedData.Category = req.body.category;

        // If new image uploaded
        if (req.file) {
            updatedData.image = req.file;
        }

        // Update product in DB
        const updatedProduct = await product.findByIdAndUpdate(
            id,
            updatedData,
            { new: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                status: 404,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            status: 200,
            message: "Product updated successfully",
            data: updatedProduct
        });
    } catch (err) {
        console.error("Error updating product:", err);
        return res.status(500).json({
            status: 500,
            message: "Error updating product",
            error: err.message
        });
    }
};

const findId = async (req, res) => {
    try {
        const { id } = req.params;
        const product3 = await product.findById(id);

        if (!product3) {
            return res.status(404).json({
                status: 404,
                message: 'product not found'
            });
        }
        return res.status(200).json({
            status: 200,
            message: 'find successfully',
            data: product3
        });
    } catch (err) {
        console.error('Error finding ID', err);
        return res.status(500).json({
            status: 500,
            message: 'Error finding ID',
            error: err.message
        });
    }
};

const unAvaliableProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product4 = await product.findByIdAndUpdate(id, { productstatus: false }, { new: true });

        if (!product4) {
            return res.status(404).json({
                status: 404,
                message: 'Product not found'
            });
        }
        return res.status(200).json({
            status: 200,
            message: 'delete successfully',
            data: product4
        });
    } catch (err) {
        console.error('Error updating product status', err);
        return res.status(500).json({
            status: 500,
            message: 'Error updating product status',
            error: err.message
        });
    }
};

module.exports = { saveProduct, findProduct, oneProductFind, updateProduct, findId, unAvaliableProduct, upload };