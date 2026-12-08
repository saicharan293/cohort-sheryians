const userModel = require("../models/user.model");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const registerUser = async(req, res) => {
    const { username, email, password, bio, imageUrl } = req.body;

    const existingUser = await userModel.findOne({
        $or:[
            { username },
            { email }
        ]
    });

    if(existingUser){
        return res.status(404).json({
            message: "User not found." + (existingUser.email == email ? "Email already exists" : "Username already exists")
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
        username, email, password: hashedPassword, bio, imageUrl
    });

    res.status(201).json({
        message: "User registered successfully",
        newUser
    });
}

const loginUser = async(req, res) => {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or:[
            { email },
            { username }
        ]
    });

    if(!user){
        return res.status(404).json({
            message: "User not found"
        })
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if(!passwordMatch){
        return res.status(401).json({
            message: "Invalid Credentials"
        })
    }

    const token = jwt.sign({id: user._id, username: user.username}, process.env.JWT_SECRET, { expiresIn: "1h"});

    res.cookie("token", token);

    res.status(200).json({
        message: "User Logged in successfully."
    })
}

const getMe = async(req, res) =>{
    const userId = req.user.id;

    const user = await userModel.findById(userId);

    res.status(200).json({
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            imageUrl: user.imageUrl
        }
    })
}

module.exports = {
    registerUser,
    getMe,
    loginUser
}