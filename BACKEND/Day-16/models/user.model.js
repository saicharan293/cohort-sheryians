const mongoose = require('mongoose');

const userModel = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "Already User name taken"],
        required: [true, "Username is required"]
    },
    email: {
        type: String,
        unique: [true, "User already exists with this email"],
        required: [true, "Email is required."]
    },
    password: {
        type: String,
        required: [true, "Password is required."]
    },
    bio:String,
    profileImage:{
        type: String,
        default: "https://ik.imagekit.io/sai2001/profile-icon.jpg",
        required: [true, "Profile Image is required."]
    }
});

module.exports = mongoose.model("users", userModel);