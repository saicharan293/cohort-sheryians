const followModel = require('../models/follow.model');
const userModel = require('../models/user.model');


const followUser = async(req, res) =>{
    const username = req.user.username;
    const { followingUsername } = req.params;

    if(username === followingUsername){
        return res.status(400).json({
            message: "follower and followee cannot be same"
        })
    }

    const doesfollowingUsernameExists = await userModel.findOne({
        username: followingUsername
    })

    if(!doesfollowingUsernameExists){
        return res.status(404).json({
            message : "User you are trying to follow does not exists."
        });
    }

    const isAlreadyFollowing = await followModel.findOne({
        followerUserName: username,
        followingUsername : followingUsername,
    });

    if(isAlreadyFollowing){
        return res.status(200).json({
            message: `You are already following ${followingUsername}`,
            follow: isAlreadyFollowing
        });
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

const unfollowUser = async(req, res) => {
    const followerUsername = req.user.username;
    const followingUsername = req.params.followingUsername;

    const isFollowingUserExists = await userModel.findOne({
        username: followingUsername
    });

    if(!isFollowingUserExists){
        return res.status(404).json({
            message: "User does not exists"
        });
    }
    
    const isUserFollowing = await followModel.findOne({
        followerUserName: followerUsername,
        followingUsername: followingUsername
    });

    if(!isUserFollowing){
        return res.status(200).json({
            message: `You are not following ${followingUsername}`
        })
    }

    await followModel.findByIdAndDelete(isUserFollowing._id);

    res.status(200).json({
        message: `You have unfollowed ${followingUsername}`
    })
}

const acceptFollowRequest = async(req, res) =>{
    const { followingUsername } = req.params;
    const username = req.user.username;

    if(followingUsername === username){
        return res.status(404).json({
            message : "You can't follow yourself"
        })
    }

    const checkFollowerRequestExists = await followModel.findOneAndUpdate(
        {
            followingUsername: followingUsername,
            status: "pending"
        },
        {
            $set: { status: "accepted"}
        },
        {
            runValidators: true
        }
    );

    if(!checkFollowerRequestExists){
        const existingRequest = await followModel.findOne({
            followerUserName : username,
            followingUsername : followingUsername
        })
        if(existingRequest && existingRequest.status === "accepted"){
            return res.status(400).json({
                message: `You already accepted the request from ${followingUsername}`
            });
        }
        return res.status(404).json({
            message : `No pending follower request found for ${username}`
        });
    }

    if(checkFollowerRequestExists.status === "accepted"){
        return res.statsus(200).json({
            message : `This follow request already accepted`
        })
    }

    res.status(200).json({
        message: "Follow request accepted"
    })

}

const allPendingRequests = async(req, res) =>{
    const requests = await followModel.find({
        status: "pending"
    });

    if(!requests){
        return res.status(404).json({
            message: "No pending requests found"
        })
    };

    res.status(200).json({
        message : "fetched pending requests successfully",
        pendingRequests: requests
    })
}

module.exports = {
    followUser,
    unfollowUser,
    acceptFollowRequest,
    allPendingRequests
}