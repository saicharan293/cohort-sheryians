const followModel = require('../models/follow.model');


const followUser = async(req, res) =>{
    const username = req.user.username;
    const { followingUsername } = req.params;

    if(username === followingUsername){
        return res.status(400).json({
            message: "follower and followee cannot be same"
        })
    }

    const followRecord = await followModel.create({
        followerUserName: username,
        followingUsername: followingUsername
    });

    res.status(201).json({
        message: `You started following ${followingUsername}`,
        followed : followRecord
    })
}

module.exports = {
    followUser
}