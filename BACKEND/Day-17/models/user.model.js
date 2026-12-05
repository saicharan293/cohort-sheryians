const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required."],
        unique: [true, "Username already taken"]
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: [true, "User with this emai already exists"]
    },
    bio: String,
    profileImage: {
        type: String,
        default: "https://ik.imagekit.io/sai2001/profile-icon.jpg",
        required: [true, "Profile image is required"]
    }
});

module.exports = mongoose.model("users", userSchema);