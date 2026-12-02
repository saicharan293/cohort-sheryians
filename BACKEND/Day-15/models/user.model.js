
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: [true, "Already username taken "]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: [true, "User with this email already exists"]
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    bio: String,
    profileImage: {
        type: String,
        default: "https://ik.imagekit.io/sai2001/profile-icon.jpg"
    }
});

module.exports = mongoose.model("users", userSchema);