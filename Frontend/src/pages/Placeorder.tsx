import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/shopContext";
import { useNavigate } from "react-router-dom";

const Placeorder = () => {
  const context = useContext(ShopContext);
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  if (!context) return <div>Loading...</div>;

  const {
    token,
    products = [],
    cartItems = [],
    currency,
    delivery_fee,
  } = context;

  useEffect(() => {
    if (!token) navigate("/login");
    if (cartItems.length === 0) navigate("/shop");
  }, [token, cartItems, navigate]);

  const productsTotal = cartItems.reduce((sum, item) => {
    const product = products.find((p) => p._id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  const finalTotal = productsTotal + delivery_fee - discount;

  const handleApplyCoupon = () => {
    if (coupon === "TYPO10") setDiscount(productsTotal * 0.1);
    else setDiscount(0);
  };

  const handlePlaceOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Place order logic here
    alert("Order placed!");
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 bg-gray-50 py-8">
      {/* LEFT SECTION: DELIVERY + PAYMENT (FORM) */}
      <div className="w-full h-full md:w-2/3 bg-white p-6 shadow rounded">
        {/* 1. DELIVERY INFO */}
        <h2 className="text-xl font-bold mb-3">Delivery Address</h2>
        <form className="space-y-4" onSubmit={handlePlaceOrder}>
          <div>
            <label className="block text-sm">Address</label>
            <input
              type="text"
              className="border p-2 w-full rounded"
              placeholder="Enter delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm">Contact Number</label>
            <input
              type="tel"
              className="border p-2 w-full rounded"
              placeholder="Enter contact number"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              required
            />
          </div>

          {/* 2. PAYMENT OPTIONS */}
          <h2 className="text-xl font-bold mt-6 mb-3">Payment Options</h2>
          <div className="flex gap-4">
            <label><input type="radio" name="payment" defaultChecked /> Card</label>
            <label><input type="radio" name="payment" /> UPI</label>
            <label><input type="radio" name="payment" /> COD</label>
          </div>

          <button
            type="submit"
            className=" bg-yellow-500 hover:bg-yellow-600 text-white font-bold p-3 rounded mt-4 text-lg"
          >
            Place Order
          </button>
        </form>
      </div>

      {/* RIGHT SECTION: ORDER SUMMARY */}
      <div className="w-full md:w-1/3 bg-white p-6 shadow rounded h-fit">
        <h2 className="text-xl font-bold mb-3">Order Summary</h2>
        <div>
          {cartItems.map((item) => {
            const product = products.find((p) => p._id === item.productId);
            if (!product) return null;
            return (
              <div key={item.productId} className="flex gap-4 mb-3 border-b pb-3">
                <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" />
                <div>
                  <div className="font-semibold">{product.name}</div>
                  <div className="text-sm text-gray-600">Qty: {item.quantity}</div>
                  <div className="text-sm">{currency}{(product.price * item.quantity).toFixed()}</div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Price Details */}
        <div className="mt-6 space-y-2 border-t pt-4 text-sm">
          <div className="flex justify-between"><span>Subtotal:</span> <span>{currency}{productsTotal.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Delivery Fee:</span> <span>{currency}{delivery_fee.toFixed(2)}</span></div>
          {discount > 0 && (
            <div className="flex justify-between text-green-600"><span>Discount:</span> <span>-{currency}{discount.toFixed(2)}</span></div>
          )}
          <div className="flex justify-between font-bold border-t pt-2 text-lg">
            <span>Total:</span>
            <span>{currency}{finalTotal.toFixed(2)}</span>
          </div>
        </div>
        {/* Coupon Code */}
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
