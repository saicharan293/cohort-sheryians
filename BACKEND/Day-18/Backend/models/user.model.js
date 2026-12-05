const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: [true, "Username already taken"]
    },
    email: {
        type: String,
        required: [true, "Email is Required"],
        unique: [true, "User already exists with this email"]
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    bio: String,
    imageUrl: {
        type: String,
        default: "https://ik.imagekit.io/sai2001/profile-icon.jpg",
        required: [true, "Profile image is required"]
    }
});

module.exports = mongoose.model("users", userSchema);