const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
    name: {
        type: String,
        required: [true, 'Please Enter Your Name'],
        trim: true
    },

    email: {
        type: String,
        required: [true, 'Please Enter Your Email Address'],
        unique: true,
        lowercase: true,
        trim: true
    },

    googleId: {
        type: String,
        unique: true,
        sparse: true
    },

    password: {
        type: String,
        required: function () {
        return !this.googleId;
    },
        minlength: 8,
        select: false
},

    phone: {
        type: String,
        default: ''
    },

    address: {
        type: String,
        default: ''
    },

    role: {
        type: String,
        enum: ['customer', 'admin', 'seller'],
        default: 'customer'
    },

    resetPasswordToken: {
        type: String,
        default: undefined,
        select: false
    },

    resetPasswordExpires: {
        type: Date,
        default: undefined,
        select: false
    },

},
    {
        timestamps:true
    }
);

const User = mongoose.model('User', userSchema);

module.exports = User;