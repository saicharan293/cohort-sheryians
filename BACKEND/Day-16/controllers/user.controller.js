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

const acceptFollowRequest = async(req, res) => {
    const userId = req.user.id;
    const { followerId } = req.params;

    const follower = await userModel.findById(followerId);

    if(!follower){
        return res.status(404).json({
            message : "User not found"
        });
    }

    const followRequest = await followModel.findOneAndUpdate(
        {
            follower: followerId,
            status: "pending"
        }
        ,{
            $set:{
                status: "accept"
            }
        }
    );

    if(!followRequest){
        const alreadyFollowing = await followModel.findOne({
            follower: followerId,
            status: "accept"
        });

        if(alreadyFollowing){
            return res.status(400).json({
                message : "You already accepted the request"
            })
        }

        return res.status(404).json({
            message : "No pending follow request"
        })
    }

    if(followRequest.status === "accept"){
        return res.status(200).json({
            message: "This follow request already accepted."
        })
    }

    res.status(201).json({
        message : "Follow request accepted"
    })
}

const getAllPendingRequests = async(req, res) => {
    const allPendingRequests = await followModel.find({
        status: "pending"
    });

    if(!allPendingRequests){
        return res.status(404).json({
            message : "No pending requests found."
        })
    }

    res.status(200).json({
        message : "Fetched all pending requests.",
        allPendingRequests
    });
}

module.exports = {
    followUser,
    unfollowUser,
    acceptFollowRequest,
    getAllPendingRequests,
    getAllUsers
}