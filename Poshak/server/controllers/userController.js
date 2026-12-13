
const User = require('../models/User');

// Get Logged in user profile
const getProfile = async (req, res) => {
    try {
        // Find the user using ID from verified JWT
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: 'User not found.'
            });
        }

        return res.status(200).json({
            message: 'Profile retrieved successfully!',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Get profile error:', error);

        return res.status(500).json({
            message: 'Server error while retrieving profile.'
        });
    }
};

module.exports = { getProfile };
