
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
        return res.status(400).json({
            message : `User already exists. `+(user.email === email ? "Email already exists." : "Username already exists")
        });
    }

    const hash = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
        username, email, password: hash, bio, profileImage
    });

    res.status(201).json({
        message: "Registration successful, Please login",
        user: newUser
    });
}

const loginUser = async(req, res) => {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or:[
            { username },
            { email }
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
        });
    }

    const token = jwt.sign({id: user._id, username: user.username}, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.cookie('token', token);
    
    res.status(200).json({
        message: 'Login successful'
    })
}


module.exports = {
    registerUser,
    loginUser
}