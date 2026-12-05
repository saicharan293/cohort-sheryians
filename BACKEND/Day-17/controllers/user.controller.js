
const followModel = require('../models/follow.model');
const userModel = require('../models/user.model');

const followUser = async(req, res) =>{
    const userId = req.user.id;
    const { toWhoId } = req.params;

    if(userId === toWhoId){
        return res.status(400).json({
            message: "Follower and Followee can't be the same user"
        })
    }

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

const getAllPendingRequests = async(req, res) => {
    const allPendingRequests = await followModel.find({
        status: "pending"
    });

    res.status(200).json({
        message: "Fetched all pending requests",
        allPendingRequests
    })
}

const acceptRequest = async(req, res) => {
    const userId = req.user.id;
    const { followerId } = req.params;

    const follower = await userModel.findById(followerId);

    if(!follower){
        return res.status(404).json({
            message: "User not found."
        })
    }

    const request = await followModel.findOneAndUpdate(
        {
            followerId: followerId,
            toWhoId: userId,
            status: "pending"
        },
        {
            $set:{ status: "accept"}
        },
        {
            new: true
        }
    );

    if(!request){
        const alreadyAccepted = await followModel.findOne({
            toWhoId: userId,
            followerId : followerId,
            status: "accept" 
        });
        
        if(alreadyAccepted){
            return res.status(400).json({
                message: "You already accepted the request"
            })
        }

        return res.status(400).json({
            message: "There is no pending request from that user"
        })
    }

    res.status(200).json({
        message: "You accepted the request"
    })
}


module.exports = {
    followUser, 
    unfollowUser,
    getAllPendingRequests,
    acceptRequest
}