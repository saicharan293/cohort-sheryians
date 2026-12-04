
const mongoose = require('mongoose');

const followSchema = new mongoose.Schema({
    follower: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "Follower is required"]
    },
    goingToFollow: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "Please mention to whom you are going to folllow"]
    },
    status:{
        type: String,
        default: "pending",
        enum:  {
            values : ["accept", "reject", "pending"],
            message: "Status can only be pending, accepted or rejected"
        }
    }
},{
    timestamps: true
});

followSchema.index({ follower: 1, goingToFollow: 1 }, { unique: true });

module.exports = mongoose.model("follows", followSchema);

