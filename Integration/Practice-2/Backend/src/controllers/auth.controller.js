
const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');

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

module.exports = {
    register
}