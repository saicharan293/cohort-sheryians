const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        require: [true, "Username is required."],
        unique: [true, "Username already taken."]
    },
    email: {
        type: String,
        require: [true, "Email is required."],
        unique: [true, "User already exists with this email."]
    },
    password: {
        type: String,
        require: [true, "Password is required."]
    },
    profileImageUrl : {
        type: String,
        default: "https://ik.imagekit.io/sai2001/profile-icon.jpg?updatedAt=1795791092841",
        require: [true, "Image url is required."]
    },
    bio: String
});

module.exports = mongoose.model("users", userSchema);