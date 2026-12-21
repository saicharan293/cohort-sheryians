const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    caption: {
        type: String,
        require: [true, "Caption is needed."]
    },
    imageUrl: {
        type: String,
        require: [true, "Image is required."]
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        require: [true, "User is required."]
    }
});

module.exports = mongoose.model('posts', postSchema);