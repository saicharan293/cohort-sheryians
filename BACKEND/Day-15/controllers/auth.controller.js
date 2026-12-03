const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const registerUser = async(req, res) => {
    const {email, username, password, bio, profileImage } = req.body;

    const isUserExists = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    });

    if(isUserExists){
        return res.status(409).json({
            message: "User already exists" + (isUserExists.email == email ? "Email already exists" : "Username already taken")
        })
    };

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username, email, password: hashedPassword, profileImage, bio
    });

    const token = jwt.sign({id: user._id, username: user.username}, process.env.JWT_SECRET, {expiresIn: "1h"});

    res.cookie("token", token);

    res.status(201).json({
        message : "User registration successful",
        user: {
            email: user.email,
            username: user.username,
            bio: user.bio,
            profileImage: user.profileImage
        }
    });
}

const loginUser = async(req, res) => {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    });

    if(!user){
        return res.status(404).json({
            message : "User not found"
        });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    
    if(!passwordMatch){
        return res.status(401).json({
            message : "Invalid Login"
        })
    }

    const token = jwt.sign({id: user._id, username: user.username}, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.cookie("token", token);

    res.status(200).json({
        message : "Login successful",
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage
        }
    });
}

module.exports = {
    registerUser,
    loginUser
};