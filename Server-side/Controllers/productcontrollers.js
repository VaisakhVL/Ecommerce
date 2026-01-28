const product = require('../Models/productschema');
const multer = require('multer');

const storage = multer.diskStorage({
    destination:function(req,res,cb){
        cb(null,"./upload");
    },
    filename:function(req,file,cb){
        cb(null,file.originalname);
    },
});

const upload = multer({storage:storage}).single('image');


const saveProduct = async (req, res) => {
    try {
        const newProduct = new product({
            ProductName: req.body.name,
            Price: req.body.price,
            Stock: req.body.stock,
            Category: req.body.category,
            productstatus:true,
            image:req.file
        });

        const savedProduct = await newProduct.save();

        res.status(200).json({
            success: true,
            status:200,
            message:' Product saved successfully',
            data: savedProduct
        });
    } catch (err) {
        console.error('Error saving product:', err);
        res.status(500).json({
            success: false,
            message: 'Error saving product ',
            error: err.message
        });
    }
};


const findProduct = async (req, res) => {
    try {
        const products = await product.find({productstatus:true});

        if (products.length == 0) {
            res.json({
                status: 404,
                message: "No products found"
            });
        }
        res.json({
            status: 200,
            data: products,
            message: 'Product fetched successfully'
        });

    } catch (err) {
        console.error('Error finding products:', err);
        res.json({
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
        if (!product) {
            res.json({
                status: 404,
                message: 'Product not found'
            });
        }
        res.json({
            status: 200,
            message: 'Product found successfully',
            data: product1

        });
    } catch (err) {
        console.error('error finding products', err);
        res.json({
            status: 500,
            message: 'error finding products',
            error: err.message
        })
    }
};
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedData = {
      ProductName: req.body.ProductName,
      Price: req.body.Price,
      Stock: req.body.Stock,
      Category: req.body.Category
    };

    // If new image uploaded
    if (req.file) {
      updatedData.image = {
        filename: req.file,
        path: req.file.path
      };
    }

    // Update product in DB
    const updatedProduct = await product.findByIdAndUpdate(
      id,
      updatedData,
      { new: true }  
    );

    if (!updatedProduct) {
      return res.json({
        status: 404,
        message: "Product not found"
      });
    }

    res.json({
      status: 200,
      message: "Product updated successfully",
      data: updatedProduct
    });

  } catch (err) {
    console.error("Error updating product:", err);
    res.status(500).json({
      status: 500,
      message: "Error updating product",
      error: err.message
    });
  }
};


const findId = async (req, res) => {
    try {
        const { id } = req.params;

        const product3 = await product.findById({ "_id": id })

        if (!product) {
            return res.json({
                status: 404,
                message: 'product not found'
            });
        }
        res.json({
            status: 200,
            message: 'find successfully',
            data: product3
        });
    } catch (err) {
        console.error('Error finding ID', err);
        res.json({
            status: 500,
            message: 'Error finding ID',
            error: err.message
        });
    }

};

const unAvaliableProduct = async(req,res) =>{
    try{
        const { id } = req.params;
        const product4 = await product.findByIdAndUpdate({'_id':id},{productstatus:false})

        if(!product){
            return res.json({
                status : 404,
                message : 'User not found'
            });
        }
        res.json({
            status : 200,
            message:'delete successfully',
            data:product4
        });
    }catch(err){
        console.error('Error finding ID',err);
        res.json({
            status:500,
            message:'Error finding ID',
            error:err.message
        });
    }
};






module.exports = { saveProduct, findProduct, oneProductFind, updateProduct,findId,unAvaliableProduct,upload };