const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");


const getAllUsers = async(req, res) => {
    const allUsers = await userModel.find();

    if(allUsers.length === 0) return res.status(200).json({ message: "No users found. "});

    res.status(200).json({
        message: "Users fetched successfully.",
        data: allUsers
    })
}

const followUser = async(req, res) => {
    const userId = req.user.id;
    const toWhoId = req.params.toWhoId;

    const user = await userModel.findById(userId);

    if(!user) return res.status(404).json({ message: "User not found." });

    const toWho = await userModel.findById(toWhoId);

    if(!toWho) return res.status(404).json({ message: "Followee not found." });

    const followerExists = await followModel.findOne({
        follower: userId,
        toWho: toWhoId
    });

    if(followerExists) return res.status(200).json({ message: "You are already following the user." });

    const newFollower = await followModel.create({ follower: userId, toWho: toWhoId });

    res.status(201).json({ 
        message : "You started following the user.",
        data : newFollower
    });
}

const unfollowUser = async(req, res) => {
    const userId = req.user.id;
    const user = await userModel.findById(userId);

    if(!user) return res.status(404).json({ message: "User not found." });

    const toWhoId = req.params.toWhoId;

    const toWhoUser = await userModel.findById(toWhoId);

    if(!toWhoUser) return res.status(404).json({ message: "Followee not found." });

    const followerExists = await followModel.findOne({
        follower: userId,
        toWho: toWhoId
    });

    if(!followerExists) return res.status(404).json({
        message: "You aren't following the user."
    });

    await followModel.deleteOne({ follower: userId, toWho: toWhoId });
    res.status(200).json({
        message: "You unfollowed the user."
    })
}

const getAllFollowersOfTheUser = async(req, res) => {
    const userId = req.user.id;
    const allFollowers = await followModel.find({toWho: userId}).populate("follower", "username profileImageUrl");

    if(allFollowers.length == 0) return res.status(400).json({message: "No followers exists for this user.", data: []});

    res.status(200).json({
        message: "Fetched all followers successfully.",
        data: allFollowers
    });
}

const getOthers = async(req, res) => {
    const userId = req.user.id;

    const follows = await followModel.find({
        $or:[
            { follower: userId },
            { toWho: userId }
        ]
    }).lean();

    const connectedUserIds = follows.map(follow =>
        follow.follower.toString() === userId
            ? follow.toWho.toString()
            : follow.follower.toString()
    );

    const others = await userModel.find({
        _id:{
            $nin: [userId, ...connectedUserIds]
        }
    })
    .select("-password")
    .lean();

    return res.status(200).json({
        success: true,
        data: others
    });
}

const getFollowing = async(req, res) => {
    const userId = req.user.id;

    const following = await followModel.find({
        toWho: userId
    }).populate("toWho", "username profileImageUrl");

    if(following.length == 0) return res.status(200).json({ message: "No following exists for this user"});

    res.status(200).json({
        message : "Following data fetched successfully.",
        data: following
    });

}

module.exports = {
    getAllUsers,
    followUser,
    unfollowUser,
    getAllFollowersOfTheUser,
    getFollowing,
    getOthers
}