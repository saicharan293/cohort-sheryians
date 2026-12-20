const userModel = require("../models/user.model");


const getAllUsers = async(req, res) => {
    const allUsers = await userModel.find();

    if(allUsers.length === 0) return res.status(200).json({ message: "No users found. "});

    res.status(200).json({
        message: "Users fetched successfully.",
        data: allUsers
    })
}

module.exports = {
    getAllUsers
}