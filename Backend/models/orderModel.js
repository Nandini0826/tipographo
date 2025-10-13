import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  items: [
    {
      name: { type: String, required: true },
      image: { type: String },
      quantity: { type: Number, required: true }, // Ensure this is present
    }
  ],
  finalTotal: {
    type: Number,
    required: true,
  },
  Street: {
    type: Object,
    required: true,
  },
  City: {
    type: Object,
    required: true,
  },
  State: {
    type: Object,
    required: true,
  },
  Pincode: {
    type: Object,
    required: true,
  },
  status: {
    type: String,
    required: true,
    default: "Order Placed",
  },
  paymentMethod: {
    type: String,
    required: true,
  },
  payment: {
    type: Boolean,
    required: true,
    default: false,
  },
  contact: {
    type: String,
  },
  date: {
    type: Number,
    required: true,
  },
});

const orderModel =
  mongoose.models.order || mongoose.model("order", orderSchema);

export default orderModel;
