const mongoose = require('mongoose');

const followSchema = new mongoose.Schema({
    followerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        require: [true, "follower is required"]
    },
    toWhoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        require: [true, "To who Id is required."]
    },
    status: {
        type: String,
        default: "pending",
        enum: {
            values: ["accept", "reject", "pending"],
            message: "Status should be only among accept, reject and pending"
        }
    }
},{
    timestamps: true
});

followSchema.index({ followerId: 1, toWhoId: 1}, {unique: true});

module.exports = mongoose.model("follows", followSchema);