
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

// Register User
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Please provide name, email and password.'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters long.'
            });
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'An account with this email already exists.'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = await User.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            role: 'customer'
        });

        return res.status(201).json({
            message: 'Account created successfully!',
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        console.error('Registration error:', error);

        return res.status(500).json({
            message: 'Server error during registration.'
        });
    }
};

// Login User
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Please provide email and password.'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_TOKEN,
            { expiresIn: '1d' }
        );

        return res.status(200).json({
            message: 'Login successful!',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login error:', error);

        return res.status(500).json({
            message: 'Server error during login.'
        });
    }
};

// Forgot Password
const forgotPassword = async(req, res) => {
    try{
        const { email } = req.body;

        if (!email) {
            return res.status(400).json ({
                message: 'Please enter your email address.'
            });
        }

        // Find account using email address
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        const responseMessage = 'If an account exists based on your provided email, then the reset link will be sent.'

        if(!user) {
            return res.status(200).json ({
                message: responseMessage
            });
        }

        // Generate Reset Token
        const passwordResetToken = crypto.randomBytes(32).toString('hex');

        const hashedToken = crypto.createHash('sha256').update(passwordResetToken).digest('hex');

        // Store hased password
        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

        await user.save();

        // Temporary link
        const resetLink = `http://localhost:5174/reset-password?token=${passwordResetToken}`;

        console.log('Password reset link:', resetLink);

        return res.status(200).json({
            message: responseMessage
        });


    } catch (error) {
        console.error('Error on Forgot Password:', error);

        return res.status(500).json({
            message: 'Server error while requesting password reset.'
        });

    }

};

const resetPassword = async(req, res) => {
    try{
        const { token, newPassword } = req.body;

        if(!token || !newPassword) {
            return res.status(400).json({
                message: 'Please provide new password and reset token.'
            });
        }

        if(typeof newPassword !== 'string' || newPassword.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters long.'
            });
        }

        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

        // Find user with valid and unexpired reset token
        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() }
        }).select('+resetPasswordToken +resetPasswordExpires');

        if (!user) {
            return res.status(400).json({
                message: 'Invalid or Expired password reset token.'
            });
        }

        user.password = await bcrypt.hash(newPassword, 12);

        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        return res.status(200).json ({
            message: 'Password Reset Successfully.'
        });        

    } catch (error) {
        console.error('Error while password resetting:', error);
        
        return res.status(500).json({
            message: 'Server Error while resetting password.'
        });
    }
};

module.exports = { registerUser, loginUser, forgotPassword, resetPassword };

