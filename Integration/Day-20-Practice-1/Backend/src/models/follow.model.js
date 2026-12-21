const mongoose = require('mongoose');

const followModel = new mongoose.Schema({
    follower : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        require: [true, "Follower is required."]
    },
    toWho: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        require: [true, "To Who User is required."]
    }
},{
    timestamps: true
});

followModel.index({ follower: 1, toWho: 1}, { unique: 1});

module.exports = mongoose.model("follows", followModel);