const userModel = require("../models/user.model");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerUser = async(req, res) => {
    const { username, email, password, bio, profileImage } = req.body;

    const user = await userModel.findOne({
        $or:[
            { username },
            { email }
        ]
    });

    if(user){
        return res.status(404).json({
            data: "User alreay exists"
        })
    }

    const hash = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
        username, email, password: hash, bio, profileImage
    });

    res.status(201).json({
        message: "User created successful.",
        data: newUser
    });
}

const loginUser = async(req, res) => {
    const { username, password } = req.body;

    const user = await userModel.findOne({ username });

    if(!user){
        return res.status(404).json({
            data: "User not found"
        })
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if(!passwordMatch){
        return res.status(401).json({
            data: "Invalid credentials"
        })
    }

    const token = jwt.sign({id: user._id, username: user.username}, process.env.JWT_SECRET, { expiresIn: "1h"});

    res.cookie("token", token);

    res.status(200).json({
        message: "User logged in successfully",
        data: {
            username: user.username,
            email : user.email,
            profileImage: user.profileImage
        }
    })
}

module.exports = {
    registerUser,
    loginUser
}