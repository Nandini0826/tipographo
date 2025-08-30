import express from 'express'
import adminauth from '../middleware/adminauth.js'
import auth from '../middleware/auth.js'
import { placeOrder, placeOrderRazorpay, placeOrderStripe, allOrders, userOrders, updateStatus } from '../controllers/orderController.js'

const orderRouter = express.Router();

//Admin features
orderRouter.post('/list',adminauth, allOrders)
orderRouter.post('/status',adminauth, updateStatus);


//payment features
orderRouter.post('/place', auth, placeOrder)
orderRouter.post('/stripe', auth, placeOrderStripe)
orderRouter.post('/Razorpay', auth, placeOrderRazorpay)

//user Feature
orderRouter.post('/userorders', auth, userOrders);

export default orderRouter;