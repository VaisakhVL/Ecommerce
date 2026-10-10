const express = require('express');
const router = express.Router();
const controller = require('./Controllers/usercontrollers');
const controll = require('./Controllers/productcontrollers');
const order = require('./Controllers/Ordercontroller');
const cart = require('./Controllers/Cartcontrollers');

// User routes
router.post('/user', controller.saveUser);
router.post('/users', controller.findUser);
router.get('/user1', controller.findUser1);
router.put('/user2/:id', controller.updateUser);
router.get('/user3/:id', controller.findId);

// Product routes
router.post('/saveproduct', controll.upload, controll.saveProduct);
router.get('/findproduct', controll.findProduct);
router.post('/productonefind', controll.oneProductFind);
router.put('/update/:id', controll.upload, controll.updateProduct);
router.get('/findidproduct/:id', controll.findId);
router.post('/unavaliable/:id', controll.unAvaliableProduct);
router.put('/unavaliable/:id', controll.unAvaliableProduct);

// Order routes
router.post('/saveorder', order.saveOrder);
router.get('/findorder/:userId', order.findOrder);
router.get('/findallorder', order.findAllOrders);
router.get('/userorder/:userId', order.userFindAllOrders);
router.get('/findoneorder/:id', order.oneOrder);

// Cart routes
router.post('/savecart', cart.saveCart);
router.get('/findallcart/:id', cart.fetchCart);
router.delete('/deletecart/:cartId', cart.removeCart);

module.exports = router;