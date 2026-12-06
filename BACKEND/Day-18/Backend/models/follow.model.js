
const mongoose = require('mongoose');

const followModel = new mongoose.Schema({
    follower:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "Follower is required"]
    },

    toWhoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "Followee is required"]
    },

    status: {
        type: String,
        default: 'pending',
        enum: {
            values: ['accept', 'pending', 'reject'],
            message: "status can only be pending, reject, accept"
        }
    }
},{
    timestamps: true
});

followModel.index({ follower: 1, toWhoId: 1}, {unique: true});

module.exports = mongoose.model("follows", followModel);