
const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Create Express application
const app = express();

// Get port from environment variables
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: 'http://localhost:5174'
}));

app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.send('POSHAK API is running!');
});

// Start server
app.listen(PORT, () => {
    console.log(`POSHAK server running on port ${PORT}`);
});
