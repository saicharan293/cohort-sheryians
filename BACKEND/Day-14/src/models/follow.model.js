const mongoose = require('mongoose');


/**
 * Follow Schema (Edge Collection Pattern)
 *
 * Models many-to-many user follow relationships as standalone edge documents
 * rather than embedding unbounded arrays inside User documents. This prevents
 * hitting MongoDB's 16MB document size limit and tracks relationship timestamps.
 */

const followSchema = new mongoose.Schema({
    follower:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "Follower is required"]
    },
    // followee: to whom following
    following:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "Following is required."]
    }
},{
    timestamps : true
});

// Prevent duplicate follow records for the same user pair and optimize follow lookups
followSchema.index({ follower: 1, following: 1}, { unique: true});

module.exports = mongoose.model("follows", followSchema);