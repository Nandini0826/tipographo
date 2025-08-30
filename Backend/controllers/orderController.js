import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

//cod
const placeOrder = async (req, res) => {

    try {
            const {userId, items, amount, address} = req.body;

        const orderData = {
            userId,
            items,
            amount,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData)
        await newOrder.save()
        await userModel.findByIdAndUpdate(userId, { cartData: {} })
        res.json({success: true, message:"Order placed"})
    }
    catch (error) {
        console.log(error)
        res.json({success: false, message:error.message})
    }
}
//stripe
const placeOrderStripe = async (req, res) => {
    const userId = req.user.id;
    const { productId } = req.body;

    try {
        const user = await userModel.findById(userId);
        
    }
    catch (e) {
        
    }
}
//Razorpay
const placeOrderRazorpay = async (req, res) => {
    const userId = req.user.id;
    const { productId } = req.body;

    try {
        const user = await userModel.findById(userId);
        
    }
    catch (e) {
        
    }
}
//Order data for admin panel
const allOrders = async (req, res) => {
    
}

//User Order data
const userOrders = async (req, res) => {
    
}

//Update Order status from Admin panel
const updateStatus = async (req, res) => {
    
}
export {placeOrder, placeOrderRazorpay, placeOrderStripe, allOrders, userOrders, updateStatus}