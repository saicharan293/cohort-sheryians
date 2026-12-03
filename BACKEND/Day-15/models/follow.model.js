const mongoose = require('mongoose');

const followSchema =  new mongoose.Schema({
    followerUserName: {
        type: String,
        ref: "users",
        required: [true, "Follower is required"]
    },
    followingUsername: {
        type: String,
        ref: "users",
        required: [true, "Following is required"]
    },
    status:{
        type: String,
        default: "pending",
        enum : {
            values : ["pending", "accepted", "rejected"],
            message: "Status can only be pending, accepted or rejected"
        }
    }
},{
    timestamps : true
});

followSchema.index({ follower: 1, following: 1}, { unique : true });


module.exports = mongoose.model("follows", followSchema);