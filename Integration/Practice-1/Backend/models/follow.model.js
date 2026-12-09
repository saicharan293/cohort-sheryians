const mongoose = require('mongoose');

const followSchema = new mongoose.Schema({
    followerId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        require: [true, "Follower is required"]
    },

    toWhoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        require: [true, "To who is required"]
    }
},{
    timestamps: true
});

followSchema.index({ followerId: 1, toWhoId: 1}, {unique: true});

module.exports = mongoose.model("follows", followSchema);