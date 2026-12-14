
const User = require('../models/User');
const bcrypt = require('bcrypt');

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


// Update Logged in User profile

const updateProfile = async (req, res) => {

    try{
        const { name, phone, address } = req.body;

        // Find Logged in User using JWT
        const user = await User.findById(req.user.id);

        if (!user){
            return res.status(404).json({
                message: 'User Not Found.'

            });
        }

        // Update Name (if provided)
        if (name != undefined) {
            if (typeof name !== 'string' || !name.trim()){
                return res.status(400).json({
                    message: 'Name cannot be empty.'
                });

            }
            user.name = name.trim();
        }

        // Update Phone (if provided)
        if (phone != undefined) {
            if (typeof phone !== 'string'){
                return res.status(400).json({
                    message: 'Phone must be string.'
                });

            }
            user.phone = phone.trim();
        }


        // Update Address (if provided)
        if (address != undefined) {
            if (typeof address !== 'string'){
                return res.status(400).json({
                    message: 'Address must be string.'
                });

            }
            user.address = address.trim();
        }

        // Save Updated information in database
        await user.save();

        return res.status(200).json({
            message: 'Profile Information updated sucessfully',

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                role: user.role

            }
        });

    } catch (error){
        console.error('Error while updating profile:', error)

        return res.status(500).json({
            message: 'Server Error while updating profile.'
        });
    }

};


// Change Logged in user password
const changePassword = async (req, res) => {

    try {
        const { currentPassword, newPassword } = req.body;

        // Check required fields
        if (!currentPassword || !newPassword ) {
            return res.status(400).json({
                message: 'Please enter current and new passwords.'
            });
        }

        // Validate new password length
        if (newPassword.length < 8) {
            return res.status(400).json ({
                message: 'Password must be atleast 8 characters long.'
            });
        }

        // Find user and include password hash
        const user = await User.findById(req.user.id).select('+password');

        if (!user) {
            return res.status(404).json({
                message: 'User Not Found'
            });
        }

        // Verify current password
        const isPasswordCorrect = await bcrypt.compare(currentPassword, user.password);

        if (!isPasswordCorrect) {
            return res.status(400).json ({
                message: 'Current password is incorrect.'
            });
        }

        // Prevent reusing the current password
        const isSamePassword = await bcrypt.compare(newPassword, user.password) 

        if (isSamePassword) {
            return res.status(400).json({
               message: 'New password must be different from current password.' 
            });
        }

        // Hash new password
        user.password = await bcrypt.hash(newPassword, 12);

        // Save updated password
        await user.save();

        return res.status(200).json({
            message: 'Password changed successfully.'
        });

    } catch (error){
        console.error('Error while changig password:', error);
        
        return res.status(500).json({
            message: 'Server error while changing password'
        });

    }

};


module.exports = { getProfile, updateProfile, changePassword };
