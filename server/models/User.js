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
        enum: ['user', 'admin'], // Role can be either 'user' or 'admin'
        default: 'user',
    },
},);

const User = mongoose.model('User', userSchema);    // Create the User model based on the schema
module.exports = User; // Export the User model for use in other files