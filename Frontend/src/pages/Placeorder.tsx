import React, { useContext, useEffect, useState,  } from "react";
import type { ChangeEvent, FormEvent } from "react";

import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ShopContext } from "../context/shopContext";
import { useNavigate } from "react-router-dom";

// --- Types ---
interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

interface CartItem {
  productId: string;
  quantity: number;
}

interface Address {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipcode: string;
  country: string;
  phone: string;
}

type PaymentMethod = "card" | "upi" | "cod";

const Placeorder: React.FC = () => {
  const context = useContext(ShopContext);
  const navigate = useNavigate();

  const [method, setMethod] = useState<PaymentMethod>("cod");
  const [formData, setFormData] = useState<Address>({
    firstName: "",
    lastName: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });
  const [coupon, setCoupon] = useState<string>("");
  const [discount, setDiscount] = useState<number>(0);

  if (!context) return <div>Loading...</div>;

  const {
    token,
    products = [],
    cartItems = [],
    setCartItems,
    delivery_fee = 0,
    currency = "₹", 
  } = context;

  const backendUrl = import.meta.env.VITE_BACKEND_URL as string;

  useEffect(() => {
    if (!token) navigate("/login");
    if (!cartItems.length) navigate("/orders");
  }, [token, cartItems, navigate]);

  const productsTotal = cartItems.reduce((sum: number, item: CartItem) => {
    const product = products.find((p: Product) => p._id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const finalTotal = productsTotal + delivery_fee - discount;

  function onChangeHandler(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setFormData((data) => ({
      ...data,
      [name]: value,
    }));
  }

  function handlePaymentChange(event: ChangeEvent<HTMLInputElement>) {
    setMethod(event.target.value as PaymentMethod);
  }

  async function handleApplyCoupon() {
    if (coupon === "SAVE10") {
      setDiscount(productsTotal * 0.1);
      toast.success("Coupon applied! 10% off.");
    } else {
      setDiscount(0);
      toast.error("Invalid coupon code.");
    }
  }

  async function onSubmitHandler(event: FormEvent) {
    event.preventDefault();

    const orderItems = cartItems
      .filter((item: CartItem) => item.quantity > 0)
      .map((item: CartItem) => {
        const product = products.find((p: Product) => p._id === item.productId);
        if (!product) return null;
        return {
          productId: item.productId,
          name: product.name,
          price: product.price,
          quantity: item.quantity,
        };
      })
      .filter(Boolean); 

    let orderData = {
  items: orderItems,
  finalTotal,
  Street: formData.street,
  City: formData.city,
  State: formData.state,
  Pincode: formData.zipcode,
  contact: formData.phone,
  status: "Order Placed",
  paymentMethod: method,
  date: Date.now(),
};


    try {
      switch (method) {
        case "cod": {
          const response = await axios.post<{ success: boolean; message?: string }>(
            `${backendUrl}/api/order/place`,
            orderData,
            { headers: { token } }
          );

          if (response.data.success) {
            setCartItems([]); 
            navigate("/orders");
          } else {
            toast.error(response.data.message || "Order failed");
          }
          break;
        }
        default:
          toast.info("Payment method not implemented yet.");
          break;
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  }

  return (
    <div className="flex flex-col md:flex-row gap-4 bg-gray-50 py-8">
      {/* Left Section - Delivery Form */}
      <div className="w-full md:w-2/3 bg-white p-6 shadow rounded">
        <h2 className="text-xl font-bold mb-3">Delivery Address</h2>
        <form className="space-y-4" onSubmit={onSubmitHandler}>
          {/* Name Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-sm mb-1">First Name*:</label>
              <input
                name="firstName"
                type="text"
                className="border p-2 rounded"
                placeholder="Enter your first name"
                onChange={onChangeHandler}
                value={formData.firstName}
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm mb-1">Last Name*:</label>
              <input
                name="lastName"
                type="text"
                className="border p-2 rounded"
                placeholder="Enter your last name"
                onChange={onChangeHandler}
                value={formData.lastName}
                required
              />
            </div>
          </div>

          {/* Street */}
          <div className="flex flex-col">
            <label className="text-sm mb-1">Street*:</label>
            <input
              name="street"
              type="text"
              className="border p-2 rounded"
              placeholder="Enter your street name"
              onChange={onChangeHandler}
              value={formData.street}
              required
            />
          </div>

          {/* City + State */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-sm mb-1">City*:</label>
              <input
                name="city"
                type="text"
                className="border p-2 rounded"
                placeholder="Enter your city name"
                onChange={onChangeHandler}
                value={formData.city}
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm mb-1">State*:</label>
              <input
                name="state"
                type="text"
                className="border p-2 rounded"
                placeholder="Enter your state"
                onChange={onChangeHandler}
                value={formData.state}
                required
              />
            </div>
          </div>

          {/* Zip + Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-sm mb-1">Pincode*:</label>
              <input
                name="zipcode"
                type="number"
                className="border p-2 rounded"
                placeholder="Enter your pin code"
                onChange={onChangeHandler}
                value={formData.zipcode}
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm mb-1">Contact No.*:</label>
              <input
                name="phone"
                type="tel"
                className="border p-2 rounded"
                placeholder="Enter your phone number"
                onChange={onChangeHandler}
                value={formData.phone}
                required
              />
            </div>
          </div>

          {/* Payment Options */}
          <h2 className="text-xl font-bold mt-6 mb-3">Payment Options</h2>
          <div className="flex gap-6">
            {["card", "upi", "cod"].map((option) => (
              <label key={option} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value={option}
                  checked={method === option}
                  onChange={handlePaymentChange}
                />{" "}
                {option.toUpperCase()}
              </label>
            ))}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold p-3 rounded mt-4 text-lg"
          >
            Place Order
          </button>
        </form>
      </div>

      {/* Right Section - Order Summary */}
      <div className="w-full md:w-1/3 bg-white p-6 shadow rounded h-fit">
        <h2 className="text-xl font-bold mb-3">Order Summary</h2>
        <div>
          {cartItems.map((item: CartItem) => {
            const product = products.find((p: Product) => p._id === item.productId);
            if (!product) return null;
            return (
              <div key={item.productId} className="flex gap-4 mb-3 border-b pb-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <div className="font-semibold">{product.name}</div>
                  <div className="text-sm text-gray-600">Qty: {item.quantity}</div>
                  <div className="text-sm">
                    {currency}
                    {(product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="mt-6 space-y-2 border-t pt-4 text-sm">
          <div className="flex justify-between">
            <span>Subtotal:</span> <span>{currency}{productsTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery Fee:</span> <span>{currency}{delivery_fee.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount:</span> <span>-{currency}{discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between font-bold border-t pt-2 text-lg">
            <span>Total:</span>
            <span>{currency}{finalTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Coupon */}
        <div className="mt-4">
          <input
            type="text"
            className="border p-1 w-2/3 rounded mr-2"
            placeholder="Apply coupon"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
          />
                    <button
            onClick={handleApplyCoupon}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >

            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default Placeorder;
