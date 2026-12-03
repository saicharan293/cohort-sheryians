const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
    post: {
        type: mongoose.Schema.Types.ObjectId,
        require: [true, 'post is required to create a like']
    },
    username: {
        type: String,
        require: [true, 'username is required to create a like']
    }
},{
    timestamps: true
});

likeSchema.index({ post: 1, username: 1}, {unique: true});

module.exports = mongoose.model("likes", likeSchema);