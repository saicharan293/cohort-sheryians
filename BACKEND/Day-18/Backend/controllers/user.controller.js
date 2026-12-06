const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");

const followUser = async(req, res) => {
    const userId = req.user.id;

    const { toWhoId } = req.params;

    const toWho = await userModel.findById(toWhoId);

    if(!toWho){
        return res.status(404).json({
            message: "User not found."
        })
    };

    const request = await followModel.findOne(
        {
            follower: userId,
            toWhoId: toWhoId,
        }
    );

    if(request){
        return res.status(400).json({
            message: "You already follow this user"
        });
    }

    const follow = await followModel.create({
        follower: userId,
        toWhoId: toWhoId
    });

    res.status(201).json({
        message: "You started following this user",
        follow
    })
}

const unfollowUser = async(req, res) => {
    const userId = req.user.id;
    const { toWhoId } = req.params;

    const user = await userModel.findById(toWhoId);
    if(!user){
        return res.status(404).json({
            message: "User not found"
        })
    }

    const followRequest = await followModel.findOne({
        follower: userId,
        toWhoId: toWhoId
    });

    if(!followRequest){
        return res.status(404).json({
            message : "You are not following this user"
        })
    }

    await followModel.deleteOne({
        follower: userId,
        toWhoId: toWhoId
    });

    res.status(200).json({
        message: "You successfully unfollowed this user"
    });
}

const getAllPendingRequests = async(req, res) => {
    const allPendingRequests = await followModel.find({
        status: "pending"
    });

    res.status(200).json({
        message: "Fetched all pending requests successfully",
        allpending: allPendingRequests
    });
}

const acceptRequest = async(req, res) => {
    const toWhoId = req.user.id;
    const { followerId } = req.params;

    const user = await userModel.findById(followerId);

    if(!user){
        return res.status(404).json({
            message: "User not found"
        });
    }

    const pendingRequest = await followModel.findOneAndUpdate(
        {
            follower: followerId,
            toWhoId: toWhoId,
            status: 'pending'
        },
        {
            $set: {
                status: "accept"
            }
        },
        {
            returnDocument : 'after'
        }
    )

    if(!pendingRequest){

        const existingRequest = await followModel.findOne({
            follower: followerId,
            toWhoId: toWhoId
        });

        if (existingRequest?.status === "accept") {
            return res.status(200).json({
                message: "You already accepted the request"
            });
        }

        return res.status(400).json({
            message: "No pending requests found from that user"
        })
    }

    res.status(200).json({
        message: "You accepted the request"
    });
}

module.exports = {
    followUser,
    getAllPendingRequests,
    acceptRequest,
    unfollowUser
}