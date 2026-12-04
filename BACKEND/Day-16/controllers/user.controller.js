const followModel = require('../models/follow.model');
const userModel = require("../models/user.model");

const followUser = async(req, res) =>{
    const userId = req.user.id;
    const { toWhoId } = req.params;

    const secondUser = await userModel.findById(toWhoId);

    if(!secondUser){
        return res.status(404).json({
            message: "Follower User not found"
        })
    }

    const isAlreadyFollowing = await followModel.findOne({
        follower: userId,
        goingToFollow: toWhoId
    });

    if(isAlreadyFollowing){
        return res.status(200).json({
            message: 'You are already following'
        });
    }

    const followRecord = await followModel.create({
        follower: userId,
        goingToFollow: toWhoId
    });

    res.status(201).json({
        message: "You started following the user"
    });
}

const unfollowUser = async(req, res) => {
    const userId = req.user.id;
    const { toWhoId } = req.params;

    const doesUserExists = await userModel.findById(toWhoId);

    if(!doesUserExists){
        return res.status(404).json({
            message : "User Not Found"
        });
    }

    const following = await followModel.findOne({
        follower: userId,
        goingToFollow: toWhoId
    });

    if(!following){
        return res.status(404).json({
            message: "You already unfollowed the user"
        });
    }

    await followModel.deleteOne({
        follower: userId,
        goingToFollow: toWhoId
    });

    res.status(201).json({
        message: "You successfully unfollowed user."
    });

}

const getAllUsers = async(req, res) => {
    const allUsers = await userModel.find().lean();
    res.status(200).json({
        message: "Fetched all user data",
        allUsers
    });
}

module.exports = {
    followUser,
    unfollowUser,
    getAllUsers
}