
const express = require("express");
const router = express.Router();

const {
  registerSeller,
  loginSeller,
  getSellerProfile,
  updateSellerProfile,
} = require("../controllers/sellerController");

const authMiddleware = require("../middleware/authMiddleware");

// Seller registration
router.post("/register", registerSeller);

// Seller login
router.post("/login", loginSeller);

// Protected test route
router.get("/verify", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Seller authentication successful!",
    sellerId: req.sellerId,
  });
});

// Get seller profile
router.get("/profile", authMiddleware, getSellerProfile);

// Update seller profile
router.put("/profile", authMiddleware, updateSellerProfile);

module.exports = router;
