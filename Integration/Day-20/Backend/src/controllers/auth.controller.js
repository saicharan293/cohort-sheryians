
const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const register = async(req, res) => {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or:[
            { username },
            { email }
        ]
    });

    if(user){
        return res.status(404).json({
            message: "User already exists with this details"+(user.email == email ? "Email already used": "Username already exists")
        });
    }

    const hash = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
        email, username, password:hash
    });

    res.status(201).json({
        message: "User registration successful.",
        data: {
            username: newUser.username,
            email: newUser.email
        }
    });
}

const login = async(req, res) => {
    const { username, password } = req.body;
    const user = await userModel.findOne({ username }).select("+password");
    if(!user){
        return res.status(404).json({
            message: "User not found."
        });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if(!passwordMatch){
        return res.status(404).json({
            message : "Invalid Credentials"
        });
    }

    const token = jwt.sign({id: user._id, username: user.username}, process.env.JWT_SECRET, { expiresIn: '1h'});

    res.cookie('token', token);

    res.status(200).json({
        message: "User logged in successfully.",
        data: {
            username: user.username,
            email: user.email
        }
    })
}

const getMe = async(req, res) => {
    const userId = req.user.id;
    const user = await userModel.findById(userId);

    if(!user) return res.status(404).json("User not found");
    
    res.status(200).json({
        message: "User fetched successfully",
        data: {
            username: user.username,
            email: user.email
        }
    })
}

module.exports = {
    register,
    login,
    getMe
}