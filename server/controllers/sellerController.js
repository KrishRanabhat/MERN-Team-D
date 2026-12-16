
const Seller = require("../models/Seller");
const bcrypt = require("bcryptjs");

// Register a new seller
const registerSeller = async (req, res) => {
  try {
    const {
      businessName,
      businessType,
      ownerName,
      email,
      phone,
      storeName,
      address,
      city,
      panVat,
      description,
      password,
    } = req.body;

    // Check required fields
    if (
      !businessName ||
      !businessType ||
      !ownerName ||
      !email ||
      !phone ||
      !storeName ||
      !address ||
      !city ||
      !panVat ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Check existing seller
    const existingSeller = await Seller.findOne({
      email: email.toLowerCase(),
    });

    if (existingSeller) {
      return res.status(409).json({
        success: false,
        message: "Seller with this email already exists.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create seller
    const seller = await Seller.create({
      businessName,
      businessType,
      ownerName,
      email,
      phone,
      storeName,
      address,
      city,
      panVat,
      description,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "Seller registered successfully!",
      seller: {
        id: seller._id,
        businessName: seller.businessName,
        ownerName: seller.ownerName,
        email: seller.email,
        storeName: seller.storeName,
        status: seller.status,
      },
    });
  } catch (error) {
    console.error("Seller registration error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error during seller registration.",
    });
  }
};

// Seller Login
const loginSeller = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter email and password.",
      });
    }

    // Find seller and include the hidden password field
    const seller = await Seller.findOne({
      email: email.toLowerCase(),
    }).select("+password");

    if (!seller) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Compare entered password with hashed password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      seller.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Generate JWT token
    const jwt = require("jsonwebtoken");

    const token = jwt.sign(
      {
        sellerId: seller._id,
        role: "seller",
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      success: true,
      message: "Seller login successful!",
      token,
      seller: {
        id: seller._id,
        businessName: seller.businessName,
        ownerName: seller.ownerName,
        email: seller.email,
        storeName: seller.storeName,
        status: seller.status,
      },
    });
  } catch (error) {
    console.error("Seller login error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error during seller login.",
    });
  }
};
const getSellerProfile = async (req, res) => {
  try {
    const seller = await Seller.findById(req.sellerId);

    if (!seller) {
      return res.status(404).json({
        success: false,
        message: "Seller not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Seller profile fetched successfully!",
      seller,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching seller profile.",
    });
  }
};


module.exports = { registerSeller, loginSeller, getSellerProfile };
