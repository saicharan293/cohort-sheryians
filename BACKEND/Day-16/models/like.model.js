const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
    post:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "posts",
        required: [true, "post is required to create a like"]
    },
    username: {
        type: String,
        required: [ true, "Username is required to create a like"]
    }
},{
    timestamps: true
});

likeSchema.index({post: 1, username: 1}, {unique: true});

module.exports = mongoose.model("likes", likeSchema);