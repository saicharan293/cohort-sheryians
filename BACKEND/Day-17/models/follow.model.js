const mongoose = require('mongoose');

const followSchema = new mongoose.Schema({
    followerId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "Follower is required"]
    },
    toWhoId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "to whom follow is required"]
    },
    status: {
        type: String,
        default: "pending",
        enum: {
            values: ["accept", "reject", "pending"],
            message: "Status can only be pending, accepted or rejected"
        }
    }
},{
    timestamps: true
});

followSchema.index({ followerId: 1, toWhoId: 1}, { unique: true });

module.exports = mongoose.model("follows", followSchema);