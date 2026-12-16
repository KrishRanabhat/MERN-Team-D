
const express = require("express");
const router = express.Router();


const {
  registerSeller,
  loginSeller,
  getSellerProfile, 
} = require("../controllers/sellerController");

// Seller registration
router.post("/register", registerSeller);

// Seller login
router.post("/login", loginSeller);

const authMiddleware = require("../middleware/authMiddleware");

// Protected test route
router.get("/verify", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Seller authentication successful!",
    sellerId: req.sellerId,
  });
});

// Protected seller profile route
router.get("/profile", authMiddleware, getSellerProfile);
module.exports = router;
