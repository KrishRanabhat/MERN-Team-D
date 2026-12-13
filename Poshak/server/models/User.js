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

    password: {
        type: String,
        required: [true, 'Password is Required'],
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

},
    {
        timestamps:true
    }
);

const User = mongoose.model('User', userSchema);

module.exports = User;