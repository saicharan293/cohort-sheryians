const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "posts",
        require: [true, "Post is required."]
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        require: [true, "User is required."]
    }
},{
    timestamps: true
});

likeSchema.index({post: 1, user: 1}, { unique: true});

module.exports = mongoose.model("likes", likeSchema);