import React, { useEffect, useState } from "react";
import axios from "axios";
import Title from "../components/Title";

interface OrderType {
  _id: string;
  status: string;
  paymentMethod: string;
  finalTotal: number;
  items: { name?: string; quantity?: number; image?: string }[];
  Street?: { value: string };
  City?: { value: string };
  State?: { value: string };
  Pincode?: string;
  contact?: string;
  date?: number;
}

const Orders: React.FC = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [token] = useState(() => localStorage.getItem("authToken") || "");
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [openOrderId, setOpenOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (token) fetchOrders();
  }, [token]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/order/userorders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const apiOrders = Array.isArray(res.data.orders) ? res.data.orders : [];
      setOrders(apiOrders);
    } catch (err) {
      console.error("Fetch orders Error", err);
    }
  };

  return (
    <div className="bg-[#061039] min-h-screen pb-8">
      <Title text1="My Orders" />
      <div className="max-w-4xl mx-auto mt-6 space-y-4">
        {orders.length === 0 && (
          <p className="text-gray-400 text-center py-6">No Orders found.</p>
        )}

        {orders.map((order) => {
          const isOpen = openOrderId === order._id;
          return (
            <div
              key={order._id}
              className="bg-[#E1F0F5] rounded-xl shadow-md hover:shadow-lg transition overflow-hidden"
            >
              {/* Main row */}
              <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={order.items?.[0]?.image || "/placeholder.jpg"}
                    alt={order.items?.[0]?.name || "Order image"}
                    className="w-20 h-20 rounded-lg object-cover border border-[#061039]/20"
                  />
                  <div>
                    <p className="font-semibold text-[#061039] text-lg">
                      OrderId: {order._id}
                    </p>
                    <p className="font-semibold text-[#061039] text-lg">
                      Products Ordered:{" "}
                      {order.items
                        ?.map((item) => `${item.name} x ${item.quantity}`)
                        .join(", ")}
                    </p>

                    <p className="text-sm text-[#061039]/70">
                      Payment: {order.paymentMethod}
                    </p>
                  </div>
                </div>

                <div className="mt-4 sm:mt-0 text-right">
                  <button
                    onClick={() => setOpenOrderId(isOpen ? null : order._id)}
                    className="px-4 py-1.5 bg-[#061039] text-white text-sm rounded-lg hover:bg-[#0a1a59] transition"
                  >
                    {isOpen ? "Hide Details" : "View Details"}
                  </button>
                </div>
              </div>

              {/* Status bar always visible */}
              <div className="bg-[#061039]/10 px-5 py-2 text-sm text-[#061039] font-medium">
                Status: {order.status}
              </div>

              {/* Expanded details */}
              {isOpen && (
                <div className="px-5 pb-4 pt-2 text-[#061039] text-sm space-y-1">
                  <p>
                    <span className="font-semibold">Amount:</span> ₹
                    {order.finalTotal}
                  </p>
                  <p>
                    <span className="font-semibold">Delivery Address:</span>{" "}
                    {[
                      order.Street?.value || order.Street,
                      order.City?.value || order.City,
                      order.State?.value || order.State,
                    ]
                      .filter(Boolean) // removes undefined
                      .join(", ")}{" "}
                    {order.Pincode}
                  </p>
                  <p>
                    <span className="font-semibold">Contact No.: </span>
                    {order.contact}
                  </p>
                  <p>
                    <span className="font-semibold">Order date: </span>
                    {order.date ? new Date(order.date).toLocaleString() : "N/A"}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;
