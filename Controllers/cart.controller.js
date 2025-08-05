// cart.controller.js
import CartItemModel from "../models/cartproduct.js";

// ✅ Add to cart
export const addToCartItem = createAsyncThunk("cart/add", async (product) => {
  console.log("Sending product to backend:", product); // ✅ DEBUG this

  const res = await axios.post(
    "http://localhost:8000/api/cart/create",
    {
      productId: product._id, // ✅ this must NOT be undefined
      quantity: 1,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return res.data.cartItem;
});


export default addToCartItemController;


// ✅ Get all cart items
export const getCartItemController = async (req, res) => {
  try {
    const items = await CartItemModel.find();
    res.status(200).json({ success: true, data: items });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ✅ Update quantity
export const updateCartItemQtyController = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || quantity == null) {
      return res.status(400).json({ success: false, message: "productId and quantity are required" });
    }

    const item = await CartItemModel.findOne({ productId });

    if (!item) {
      return res.status(404).json({ success: false, message: "Cart item not found" });
    }

    item.quantity = quantity;
    await item.save();

    res.status(200).json({ success: true, message: "Quantity updated", data: item });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ✅ Delete cart item
export const deleteCartItemQtyController = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: "productId is required" });
    }

    await CartItemModel.findOneAndDelete({ productId });

    res.status(200).json({ success: true, message: "Item removed from cart" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
