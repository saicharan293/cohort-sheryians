const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");

const followUser = async(req, res) => {
    const userId = req.user.id;
    const toWhoId = req.params.toWhoId;

    if(userId === toWhoId) return res.status(400).json({message: "Follower and Followee can't be the same."})

    const user = await userModel.findById(userId);

    if(!user){
        return res.status(404).json({
            message: "User not found."
        });
    }

    const toWho = await userModel.findById(toWhoId);

    if(!toWho){
        return res.status(404).json({
            message: "Followee not found."
        });
    }

    const existing = await followModel.findOne({
        followerId : userId,
        toWhoId: toWhoId
    });

    if(existing){
        return res.status(200).json({
            message: "You already following the user"
        })
    }

    const newFollower = await followModel.create({
        followerId: userId,
        toWhoId: toWhoId
    });

    res.status(201).json({
        message: "You started following the user.",
        data: newFollower
    });
}

const unfollowUser = async(req, res) => {
    const userId = req.user.id;
    const toWhoId = req.params.toWhoId;

    if(userId === toWhoId) return res.status(400).json({ message: "Follower and Followee can't be same." });

    const user = await userModel.findById(userId);
    if(!user) return res.status(400).json({ message: "User not found." });

    const toWho = await userModel.findById(toWhoId);
    if(!toWho) return res.status(404).json({ message: "User not found." });

    const request = await followModel.findOne({
        followerId: userId,
        toWhoId: toWhoId
    });

    if(!request) return res.status(404).json({ message: "You aren't following the user." });

    const unfollow = await followModel.deleteOne({
        followerId: userId,
        toWhoId: toWhoId
    });

    res.status(200).json({
        message: "You successfully unfollowed the user."
    })
}

const acceptRequest = async(req, res) => {
    const userId = req.user.id;
    const followerId = req.params.followerId;

    const user = await userModel.findById(userId);
    if(!user) return res.status(404).json({ message: "User not found." });

    const follower = await userModel.findById(followerId);
    if(!follower) return res.status(404).json({ message: "User not found." });

    const request = await followModel.findOneAndUpdate(
        {
            followerId: followerId,
            toWhoId: userId,
            status: "pending"
        },
        {
            $set:{
                status: "accept"
            }
        },
        {
            returnDocument: 'after'
        }
    );

    if(!request){
        const existing = await followModel.findOne({
            followerId: followerId,
            toWhoId: userId,
        });

        if(existing.status === "accept"){
            return res.status(400).json({
                message: "You already accepted the requested."
            })
        }

        return res.status(400).json({
            message: "There is no pending request from the user."
        })
    }

    res.status(200).json({
        message: "You accepted the follow request."
    })
}

const getAllPendingRequests = async(req, res) => {
    const allPending = await followModel.find({
        status: "pending"
    });

    if(allPending.length === 0) return res.status(404).json({ message: "There are no pending requests." });

    res.status(200).json({
        message: "Fetched all pending requests.",
        data: allPending
    })
}

const getAllUsers = async(req, res) => {
    const allUsers = await userModel.find();

    if(allUsers.length === 0)
        return res.status(404).json({message: "No users found."});

    res.status(200).json({
        message: "Fetched all users successfully.",
        data: allUsers
    });
}

module.exports = {
    followUser,
    getAllUsers,
    unfollowUser,
    acceptRequest,
    getAllPendingRequests
}