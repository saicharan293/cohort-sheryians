const userModel = require("../models/user.model");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerUser = async(req, res) => {
    const { username, email, password, bio } = req.body;

    const user = await userModel.findOne({
        $or:[
            { username },
            { email }
        ]
    });

    if(user) 
        return res.status(400).json({ message: "User already exists. "+(user.username == username ? "Username already taken." : "Email already exists.")});
    
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
        username, password: hashedPassword, email, bio
    });

    res.status(201).json({
        message: "User Registration successful.",
        data: {
            username: newUser.username,
            email: newUser.email,
            bio: newUser.bio
        }
    })
}

const loginUser = async(req, res) => {
    const { username, password } = req.body;

    const user = await userModel.findOne({username});

    if(!user) return res.status(404).json({message: "User not found."});

    const passwordMatch = await bcrypt.compare(password, user.password);

    if(!passwordMatch) return res.status(401).json({message: "Invalid credentials."});

    const token = jwt.sign({id: user._id, username: user.username }, process.env.JWT_SECRET, {expiresIn: "1h"});

    res.cookie("token", token);

    res.status(200).json({
        message : "User login successful.",
        data : {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}


module.exports = {
    registerUser,
    loginUser
}