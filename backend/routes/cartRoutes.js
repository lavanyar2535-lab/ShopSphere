const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  addToCart,
  getCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
} = require("../controllers/cartController");

const router = express.Router();

// All cart routes require login
router.use(authMiddleware);

// Add product to cart
router.post("/add", addToCart);

// Get logged-in user's cart
router.get("/", getCart);

router.put("/update/:productId", updateCartQuantity);

router.delete("/remove/:productId", removeFromCart);

router.delete("/clear", clearCart); 

module.exports = router;