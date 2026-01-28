const order = require('../Models/Orderschema');


const saveOrder = async(req,res) =>{
    try{
        const one = new order({
            userId:req.body.userId,
            productId:req.body.productId,
            amount:req.body.amount
        });
        const order1 = await one.save();
        res.status(200).json({
            status:200,
            message:'order successfully',
            data:order1
        })
    }catch(err){
        console.error('you have enterted some wrong value',err);
        res.status(500).json({
            message:err
        });
    }
};

const findOrder = async(req, res)=>{
   
    try{
        const two = await order.find({userId:req.params.userId}).populate("userId productId")

        res.json({
            status:200,
            data:two,
            message:'Order  fetch successfully'
        });
    }catch(err){
        console.error('Error finding orders',err);
        res.json({
            status:500,
            message:'Internal server error',
            error:err.message
        });
    }
};

const findAllOrders = async(req,res)=>{
    try{
        const viewOrder = await order.find({}).populate("userId productId")

        res.json({
            status:200,
            data:viewOrder,
            Message:'Order fetched successfully'
        });

    }catch(err){
        res.json({
            status:500,
            message:'Error finding Orders',
            error:err.message
        });
    }
};

const userFindAllOrders = async(req,res)=>{
    try{
       const { userId } = req.params;
        const fullOrder= await order.find({userId}).populate("userId productId")

        res.json({
            status:200,
            message:"Order fetching successfully",
            data:fullOrder
        });
    }catch(err) {
        res.json({
            status:500,
            message:"Error finding errors",
            error:err.message
        });
    }
};

const oneOrder = async(req,res) =>{
        try{
        const {id} = req.params;
        const viewOneOrder = await order.findById({ "_id":id }).populate("userId productId");
        if(!order){
            res.json({
                status:404,
                message:"Order not found"
            });
        }
        res.json({
            status:200,
            message:"Order found successfully",
            data:viewOneOrder
        });
    }catch(err){
        res.json({
            status:500,
            message:'Error finding Order',
            error:err.message
        })
    }
};

module.exports = { saveOrder , findOrder,findAllOrders,userFindAllOrders,oneOrder}
