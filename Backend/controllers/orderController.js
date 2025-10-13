import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

//cod
const placeOrder = async (req, res) => {
  try {
    const {
      items,
      finalTotal,
      Street,
      City,
      State,
      Pincode,
      contact,
    } = req.body;

    const orderData = {
      userId: req.user._id,
      email: req.user.email,
      items,
      finalTotal,
      Street,
      City,
      State,
      Pincode,
      contact,
      status: "Order Placed",
      payment: false,
      paymentMethod: "COD",
      date: Date.now(),
    };
    const newOrder = new orderModel(orderData);
    await newOrder.save();
    await userModel.findByIdAndUpdate(req.user._id, { cartData: [] });
    res.json({ success: true, message: "Order placed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
//stripe
const placeOrderStripe = async (req, res) => {
  const userId = req.user.id;
  const { productId } = req.body;

  try {
    const user = await userModel.findById(userId);
  } catch (e) {}
};
//Razorpay
const placeOrderRazorpay = async (req, res) => {
  const userId = req.user.id;
  const { productId } = req.body;

  try {
    const user = await userModel.findById(userId);
  } catch (e) {}
};
//Order data for admin panel
const allOrders = async (req, res) => {
  try { 
    const orders = await orderModel.find({});
    res.json({ success: true, orders });

  }
  catch (error) {
    console.log(error)
    res.json({success:false, message:error.message})
  }
};

//User Order data
const userOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await orderModel.find({ userId });
    console.log(orders);
    console.log('req.userId', req.user.id);

    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//Update Order status from Admin panel
const updateStatus = async (req, res) => {};
export {
  placeOrder,
  placeOrderRazorpay,
  placeOrderStripe,
  allOrders,
  userOrders,
  updateStatus,
};
