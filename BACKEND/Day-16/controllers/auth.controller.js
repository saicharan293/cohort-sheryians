const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');

const registerUser = async(req, res) => {
    const { username, email, password, bio, profileImage } = req.body;

    const isUserExists = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    });

    if(isUserExists){
        return res.status(409).json({
            message : "User already registered. " + (isUserExists.email === email ? "Email already exists" : "Username already exists") 
        });
    }

    const hash = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
        username, email, password: hash, bio, profileImage
    });

    const token = jwt.sign({id: newUser._id, username: newUser.username}, process.env.JWT_SECRET, {expiresIn: "1h"});

    res.cookie("token", token);

    res.status(201).json({
        message : "User Registration successful",
        newUser : {
            username: newUser.username,
            email: newUser.email,
            bio: newUser.bio,
        }
    });
}

const loginUser = async(req, res) => {
    const { username, email, password } = req.body;

    const doesUserExists = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    });

    if(!doesUserExists){
        return res.status(400).json({
            message : "User doesnot exist"
        });
    }

    const passwordMatch = await bcrypt.compare(password, doesUserExists.password);
    if(!passwordMatch){
        return res.status(401).json({
            message : "Invalid login credentials"
        });
    }

    const token = jwt.sign({id: doesUserExists._id, username: doesUserExists.username}, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.cookie("token", token);

    res.status(200).json({
        message: "Login successful"
    });

}

module.exports = {
    registerUser,
    loginUser
}