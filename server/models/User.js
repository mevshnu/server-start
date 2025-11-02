const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true, // Ensures that email is unique across users
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['user', 'admin','supplier'], // Role can be either 'user' or 'admin'
        default: 'user',
    },
    // profileimg: {
    //     type: String,
    // },
     profileimg: {
        type: [String],
    },
    verified: {
        type: Boolean,
        default: false, // New users are unverified by default
    },
    createadAt: {
        type: Date,
        default: Date.now,
    },
});

const User = mongoose.model('User', userSchema);    // Create the User model based on the schema
module.exports = User; // Export the User model for use in other files