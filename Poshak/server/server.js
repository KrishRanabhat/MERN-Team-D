
require('dotenv').config();


const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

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

// Start application after database connects
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`POSHAK server running on port ${PORT}`);
    });
};

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);


startServer();
