
const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    caption : {
        type: String,
        default: ""
    },
    imgUrl : {
        type: String,
        rquired: [true, "imgUrl is required for creating a post"]
    },
    user:{
        ref: "users",
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "user id is required for creating a post"]
    }
});

module.exports = mongoose.model("posts", postSchema);