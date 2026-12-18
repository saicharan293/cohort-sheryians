const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        require: [true, 'Username is required'],
        unique: [true, "Username already taken"]
    },
    email: {
        type: String,
        require: [true, 'Email is required'],
        unique: [true, "User with this email already exists"]
    },
    password: {
        type: String,
        require: [true, "Password is required"],
        select: false
    },
    bio: String,
});

module.exports = mongoose.model("users", userSchema);