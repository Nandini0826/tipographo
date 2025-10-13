import userModel from "../models/userModel.js";

// Add products to cart
const addToCart = async (req, res) => {
  const userId = req.user.id;
  const { productId } = req.body;
  if (!productId) {
  return res.status(400).json({ success: false, message: "Product ID is required" });
}

  try {
    const user = await userModel.findById(userId);
    if (!user) return res.json({ success: false, message: "User not found" });
    const existingItem = user.cartData.find(
      (item) => item.productId && item.productId.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      user.cartData.push({ productId, quantity: 1 });
    }
    await user.save();
    res.json({ success: true, message: "Cart Updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Update user cart
const updateCart = async (req, res) => {
  const userId = req.user.id;
  const { productId, quantity } = req.body;
  try {
    const user = await userModel.findById(userId);

    if (!user) {
      return res.json({ error: "User not found" });
    }
    const cartItemIndex = user.cartData.findIndex(
      (item) => item.productId.toString() === productId
    );
    if (cartItemIndex === -1) {
      return res.json({ success: false, message: "Product not found in Cart" });
    }
    if (quantity <= 0) {
      user.cartData.splice(cartItemIndex, 1);
    } else {
      user.cartData[cartItemIndex].quantity = quantity;
    }
    await user.save();
    res.json({ success: true, message: "Cart updated successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Get cart data
const getUserCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const userData = await userModel.findById(userId);
    if (!userData) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    const cartData = userData.cartData || {};

    res.json({ success: true, cartData });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Remove item from cart
const removeItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.body;
    const userData = await userModel.findById(userId);
    if (!userData) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    const idx = userData.cartData.findIndex(
      (item) => item.productId.toString() === productId.toString()
    );

    if (userData.cartData[idx].quantity == 1) {
      userData.cartData.splice(idx, 1);
      await userData.save();
      return res.json({ success: true, message: "Item removed from cart" });
    } else if (userData.cartData[idx].quantity > 1) {
      userData.cartData[idx].quantity -= 1;
      await userData.save();

      return res.json({ success: true, message: "Quantity reduced from cart" });
    } else {
      return res.json({ success: false, message: "Item not found in cart" });
    }
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export { addToCart, updateCart, getUserCart, removeItem };
