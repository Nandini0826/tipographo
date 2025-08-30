import React, { useContext, useEffect } from "react";
import { ShopContext } from "../context/shopContext";
import type { Product, CartItem as ContextCartItem } from "../context/shopContext";
import { useNavigate } from "react-router-dom";

const Cart: React.FC = () => {
  const context = useContext(ShopContext);

  if (!context) {
    return <div>Loading...</div>;
  }

  const {
    token,
    products,
    cartItems,
    addToCart,
    removeFromCart,
    currency,
    delivery_fee,
  } = context;

  const navigate = useNavigate();

  // Redirect to login if no token
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  if (cartItems.length === 0) {
    return (
      <div className="text-center p-8 text-gray-600">
        <p>Your cart is empty.</p>
      </div>
    );
  }

  // Calculate total price including delivery fee
  const totalPrice = cartItems.reduce((sum, item) => {
    const product = products.find((p) => p._id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0) + delivery_fee;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Shopping Cart</h1>

      {/* Cart Items List */}
      <div className="space-y-6">
        {cartItems.map((item: ContextCartItem) => {
          const productData = products.find(
            (product: Product) => product._id === item.productId
          );

          if (!productData) return null;

          return (
            <div
              key={item.productId}
              className="flex items-center border rounded p-4 shadow-sm"
            >
              {/* Product Image */}
              <img
                src={productData.image}
                alt={productData.name}
                className="w-24 h-24 object-cover rounded"
              />

              {/* Product Details */}
              <div className="flex flex-col flex-grow ml-6">
                <h2 className="text-lg font-semibold">{productData.name}</h2>
                <p className="text-gray-600">{productData.category}</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => removeFromCart(item.productId)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 rounded px-3 py-1 text-lg font-semibold select-none"
                  aria-label={`Remove one ${productData.name}`}
                >
                  -
                </button>
                <span className="min-w-[30px] text-center text-lg">{item.quantity}</span>
                <button
                  onClick={() => addToCart(item.productId)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 rounded px-3 py-1 text-lg font-semibold select-none"
                  aria-label={`Add one ${productData.name}`}
                >
                  +
                </button>
              </div>

              {/* Price */}
              <div className="ml-8 text-lg font-semibold">
                {currency} {productData.price * item.quantity}
              </div>
            </div>
          );
        })}
      </div>

      {/* Price summary and checkout */}
      <div className="mt-10 border-t pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="text-lg font-medium space-y-1">
          <div>Total (including delivery fee):</div>
          <div className="text-2xl font-bold">
            {currency} {totalPrice.toFixed(2)}
          </div>
          <div className="text-sm text-gray-500">
            Delivery fee: {currency}
            {delivery_fee.toFixed(2)}
          </div>
        </div>

        <button onClick={() => navigate("/placeorder")}          
          className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold px-8 py-3 rounded shadow"
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
