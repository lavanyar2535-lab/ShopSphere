const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
  placeOrder,
  getMyOrders,
  getSingleOrder,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

const router = express.Router();

/*
====================================
USER ROUTES
====================================
*/

// Place a new order
router.post(
  "/",
  authMiddleware,
  placeOrder
);

// Get logged-in user's orders
router.get(
  "/my",
  authMiddleware,
  getMyOrders
);

// Get a single order
router.get(
  "/:id",
  authMiddleware,
  getSingleOrder
);

// Cancel an order
router.put(
  "/:id/cancel",
  authMiddleware,
  cancelOrder
);


/*
====================================
ADMIN ROUTES
====================================
*/

// Get all orders
router.get(
  "/admin/all",
  authMiddleware,
  adminMiddleware,
  getAllOrders
);

// Update order status
router.put(
  "/admin/:id/status",
  authMiddleware,
  adminMiddleware,
  updateOrderStatus
);

module.exports = router;