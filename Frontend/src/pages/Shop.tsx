import React, { useState, useEffect, useContext } from "react";
import type { ChangeEvent } from "react";
import { ShopContext } from "../context/shopContext";
import type { Product } from "../context/shopContext";

type SortType = "relevant" | "low-high" | "high-low";

const Shop: React.FC = () => {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("ShopContext must be used within a ShopContextProvider");
  }

  const { getProductsData, addToCart, removeFromCart, cartItems, loading, products } = context;

  const [showFilter, setShowFilter] = useState<boolean>(false);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<string[]>([]);
  const [sortType, setSortType] = useState<SortType>("relevant");

  useEffect(() => {
    getProductsData();
    // eslint-disable-next-line
  }, []);

  // Helper to get quantity from cartItems array
  const getQuantity = (productId: string) => {
    const cartItem = cartItems.find(item => item.productId === productId);
    return cartItem ? cartItem.quantity : 0;
  };

  const toggleCategory = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCategory((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value]
    );
  };

  // Unified filter + sort function
  const filterAndSortProducts = () => {
    let filtered = [...products];
    if (category.length > 0) {
      filtered = filtered.filter((item) => category.includes(item.category));
    }
    if (sortType === "low-high") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
      filtered.sort((a, b) => b.price - a.price);
    }
    setFilteredProducts(filtered);
  };

  useEffect(() => {
    filterAndSortProducts();
    // eslint-disable-next-line
  }, [products, category, sortType]);

  if (loading) {
    return (
      <div className="flex min-h-screen justify-center items-center">
        <span className="text-xl text-gray-600">Loading products...</span>
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen text-[#061039] bg-[#E1F0F5] flex flex-col">
      <h1 className="text-3xl font-bold mb-6 text-center">Necessary Products</h1>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div
          onClick={() => setShowFilter(!showFilter)}
          className="cursor-pointer text-sm text-blue-800"
        >
          {showFilter ? "Hide Filters" : "Show Filters"}
        </div>
        <div className="text-sm">
          <label htmlFor="sort" className="mr-2 font-medium">
            Sort By:
          </label>
          <select
            id="sort"
            value={sortType}
            onChange={(e) => setSortType(e.target.value as SortType)}
            className="px-2 py-1 rounded border text-gray-700"
          >
            <option value="relevant">Relevant</option>
            <option value="low-high">Low to High</option>
            <option value="high-low">High to Low</option>
          </select>
        </div>
      </div>

      {showFilter && (
        <div className="mt-4">
          <p className="text-sm font-medium mb-2">Categories:</p>
          <div className="flex gap-4 text-sm font-light text-gray-700">
            {["paper", "ink", "machines"].map((cat) => (
              <label key={cat} className="flex items-center gap-1 cursor-pointer">
                <input
                  type="checkbox"
                  value={cat}
                  checked={category.includes(cat)}
                  onChange={toggleCategory}
                  className="w-3 h-3"
                />
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div
              key={item._id}
              className="border p-3 rounded shadow hover:shadow-lg transition bg-white flex flex-col"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 lg:h-56 object-cover mb-2 rounded"
              />
              <h2 className="font-semibold">{item.name}</h2>
              <p className="text-sm text-gray-500 mb-2">{item.description}</p>
              <p className="text-sm text-gray-700 mb-2">₹{item.price}</p>

              {getQuantity(item._id) > 0 ? (
                <div className="flex items-center gap-2 mt-auto">
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 text-gray-800"
                  >
                    -
                  </button>
                  <span className="min-w-[20px] text-center">{getQuantity(item._id)}</span>
                  <button
                    onClick={() => addToCart(item._id)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 text-gray-800"
                  >
                    +
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => addToCart(item._id)}
                  className="bg-[#061039] text-white text-sm py-1 px-3 rounded hover:bg-blue-900 mt-auto"
                >
                  Add to Cart
                </button>
              )}
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-600">No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Shop;
