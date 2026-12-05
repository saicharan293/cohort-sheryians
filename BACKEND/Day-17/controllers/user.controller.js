
const followModel = require('../models/follow.model');
const userModel = require('../models/user.model');

const followUser = async(req, res) =>{
    const userId = req.user.id;
    const { toWhoId } = req.params;

    const toWho = await userModel.findById(toWhoId);

    if(!toWho){
        return res.status(404).json({
            message : "User not found."
        })
    }

    const alreadyFollowed = await followModel.findOne({
        followerId: userId,
        toWhoId: toWhoId
    });

    if(alreadyFollowed){
        return res.status(200).json({
            message: "You are already following the user"
        })
    }

    const follow = await followModel.create({
        followerId: userId,
        toWhoId: toWhoId
    });

    res.status(201).json({
        message: "You started following the user",
        follow
    })
}

const unfollowUser = async(req, res) => {
    const userId = req.user.id;
    const { toWhoId } = req.params;

    const user = await userModel.findById(toWhoId);
    if(!user){
        return res.status(404).json({
            message: "User not found."
        })
    }

    const alreadyFollowed = await followModel.findOne({
        followerId: userId,
        toWhoId: toWhoId
    });

    if(!alreadyFollowed){
        return res.status(400).json({
            message: "You already unfollowed the user"
        });
    }

    const unfollow = await followModel.findOneAndDelete({
        followerId: userId,
        toWhoId: toWhoId
    });

    res.status(200).json({
        message: "You have successfully unfollowed the user"
    });
}
module.exports = {
    followUser, 
    unfollowUser
}