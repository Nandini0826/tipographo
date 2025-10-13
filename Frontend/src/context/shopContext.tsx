import React, { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

// Product interface
export interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

// Cart item interface (array-based)
export interface CartItem {
  productId: string;
  quantity: number;
}

// Context type
export interface ShopContextType {
  products: Product[];
  currency: string;
  delivery_fee: number;
  backendUrl: string;
  token: string;
  setToken: (token: string) => void;
  navigate: (path: string) => void;
  addToCart: (productId: string) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  cartItems: CartItem[];
  setCartItems: (
    items: CartItem[] | ((prev: CartItem[]) => CartItem[])
  ) => void;
  fetchCart: () => Promise<void>;
  getCartCount: () => number;
  loading: boolean;
  getProductsData: () => Promise<void>;
}

interface ShopProviderProps {
  children: ReactNode;
}

export const ShopContext = createContext<ShopContextType | undefined>(
  undefined
);

const ShopContextProvider: React.FC<ShopProviderProps> = ({ children }) => {
  const currency = "₹";
  const delivery_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL as string;

  const [token, setTokenState] = useState(
    () => localStorage.getItem("authToken") || ""
  );
  const setToken = (newToken: string) => {
    setTokenState(newToken);
    if (newToken) {
      localStorage.setItem("authToken", newToken);
    } else {
      localStorage.removeItem("authToken");
    }
  };

  const [loading, setLoading] = useState<boolean>(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const navigateHook = useNavigate();

  // Fetch product list
  const getProductsData = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/list`);
      if (response.data.success) {
        setProducts(response.data.products);
        setLoading(false);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Failed to fetch products");
    }
  };

  // Fetch cart
  const fetchCart = async () => {
    if (!token) return;
    try {
      const res = await axios.get(`${backendUrl}/api/cart/get`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        // Convert object {id: qty} → array [{productId, quantity}]
        if (!Array.isArray(res.data.cartData)) {
          const arrayData: CartItem[] = Object.entries(res.data.cartData).map(
            ([id, qty]) => ({
              productId: id,
              quantity: Number(qty),
            })
          );
          setCartItems(arrayData);
        } else {
          setCartItems(res.data.cartData);
        }
        setLoading(false);
      }
    } catch (err) {
      console.error("Fetch Cart Error", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    getProductsData();
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchCart();
    }
  }, [token]);

  // Add to cart
  const addToCart = async (productId: string) => {
    if (!token) {
      toast.warning("Please login first");
      navigateHook("/login");
      return;
    }

    // Update local state (optimistic update)
    setCartItems((prev) => {
      const found = prev.find((it) => it.productId === productId);
      if (found) {
        return prev.map((it) =>
          it.productId === productId ? { ...it, quantity: it.quantity + 1 } : it
        );
      } else {
        return [...prev, { productId, quantity: 1 }];
      }
    });

    try {
      const res = await axios.post(
        `${backendUrl}/api/cart/add`,
        { productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await fetchCart();
      toast.success(res.data.message);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err.message);
      await fetchCart();
    }
  };

  // Remove from cart
  const removeFromCart = async (productId: string) => {
    if (!token) {
      toast.warning("Please login first");
      navigateHook("/login");
      return;
    }

    // Update local state
    setCartItems((prev) => {
      const found = prev.find((it) => it.productId === productId);
      if (!found) return prev;
      if (found.quantity <= 1) {
        return prev.filter((it) => it.productId !== productId);
      } else {
        return prev.map((it) =>
          it.productId === productId ? { ...it, quantity: it.quantity - 1 } : it
        );
      }
    });

    try {
      const res = await axios.post(
        `${backendUrl}/api/cart/remove`,
        { productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(res.data.message);
      fetchCart();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err.message);
      await fetchCart();
    }
  };

  // Get total count of items in cart
  const getCartCount = () => {
    return cartItems.reduce((acc, item) => acc + (item.quantity || 0), 0);
  };

  // Provide context value
  const value: ShopContextType = {
    products,
    currency,
    delivery_fee,
    backendUrl,
    token,
    setToken,
    navigate: navigateHook,
    addToCart,
    removeFromCart,
    cartItems,
    setCartItems,
    loading,
    fetchCart,
    getCartCount,
    getProductsData,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
