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


module.exports = {
    followUser,
    getAllUsers
}