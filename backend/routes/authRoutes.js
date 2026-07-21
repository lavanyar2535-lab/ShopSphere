const express = require("express");
const {
  registerUser,
  loginUser,
  getProfile,
  getAllUsers,
  deleteUser,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

const { registerValidation } = require("../validators/authValidator");
const validationMiddleware = require("../middleware/validationMiddleware");


// Public Routes
router.post(
  "/register",
  registerValidation,
  validationMiddleware,
  registerUser
);

router.post("/login", loginUser);

// Protected Route
router.get("/profile", authMiddleware, getProfile);

router.get(
  "/users",
  authMiddleware,
  adminMiddleware,
  getAllUsers
);

router.delete(
  "/users/:id",
  authMiddleware,
  adminMiddleware,
  deleteUser
);

module.exports = router;