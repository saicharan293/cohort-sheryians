const userModel = require('../models/user.model');
const followModel = require('../models/follow.model');


const getAllUsers = async(req, res) => {
    const allUsers = await userModel.find();
    res.status(200).json({
        message: "Fetched Users successfully.",
        allUsers
    });
}

const followUser = async(req, res) => {
    const { toWhoId } = req.params;
    const userId = req.user.id;

    if(toWhoId === userId){
        return res.status(400).json({
            message: "Follower and followee cannot be same."
        })
    }

    const user = await userModel.findById(userId);

    if(!user){
        return res.status(404).json({
            message: "User not found"
        });
    }

    const record = await followModel.findOne({
        toWhoId: toWhoId,
        followerId: userId
    });

    if(record){
        return res.status(400).json({
            messag: "You are already following the user"
        });
    }

    const follow = await followModel.create({
        toWhoId: toWhoId,
        followerId: userId
    });

    res.status(201).json({
        message: "You started following the user",
        data: follow
    });
}

const unfollowUser = async(req, res) => {
    try {
        
        const { toWhoId } = req.params;
        const userId = req.user.id;
    
        const user = await userModel.findById(userId);
    
        if(!user){
            return res.status(404).json({
                message: "User not found."
            })
        }
    
        const request = await followModel.findOneAndDelete(
            {
                followerId: userId,
                toWhoId
            }
        );
    
        if(!request){
            return res.status(400).json({
                message: "You are not following this user."
            })
        }
    
        res.status(200).json({
            message: "You unfollowed the user succesfully."
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error.",
            error: error.message
        })
    }
}

const acceptRequest = async(req, res) => {
    const { followerId } = req.params;
    const toWhoId = req.user.id;

    if(followerId === toWhoId){
        return res.status(400).json({
            message: "Follower and followee can't be the same user."
        })
    }
    const user = await userModel.findById(followerId);

    if(!user){
        return res.status(404).json({
            message: "User not found"
        })
    }

    const record = await followModel.findOneAndUpdate(
        {
            followerId: followerId,
            toWhoId,
            status: "pending"
        }
        ,{
            $set: { status: "accept"}
        }
        ,{
            returnDocument: 'after'
        }
    );

    if(!record){
        const existing = await followModel.findOne(
            {
                followerId: followerId,
                toWhoId,
            }
        );

        if(existing?.status === "accept"){
            return res.status(200).json({
                message: "You already accepted the request"
            })
        }

        return res.status(400).json({
            message: "There is no pending request from the user"
        });
    }

    res.status(200).json({
        message: "You accepted the pending request from the user."
    })
}

module.exports = {
    followUser,
    getAllUsers,
    unfollowUser,
    acceptRequest
}