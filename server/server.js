
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const sellerRoutes = require("./routes/sellerRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.json({
    message: "POSHAK Backend is running successfully!",
  });
});

// Seller API routes
app.use("/api/sellers", sellerRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// Start server after database connection
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`POSHAK Server running on port ${PORT}`);
  });
};

startServer();
