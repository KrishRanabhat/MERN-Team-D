
const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');
const { getProfile, updateProfile, changePassword } = require('../controllers/userController');

// Protected profile route
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile); // Update User's Profile Information

// Change User's Password
router.put('/change-password', protect, changePassword);

module.exports = router;
