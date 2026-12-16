require('dotenv').config()
const userModel = require("../models/user.model");
const ImageKit = require('@imagekit/nodejs');
const postModel = require('../models/post.model');
const { toFile } = require('@imagekit/nodejs');

const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

const createPost = async(req, res) => {
    const userId = req.user.id;

    const user = await userModel.findById(userId);
    if(!user){
        return res.status(404).json({
            message: "User not found."
        });
    }

    if(!req.file){
        return res.status(404).json({
            message: "File not found"
        });
    }

    const file = await imageKit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), req.file.originalname),
        fileName: req.file.originalname,
        folderName: "practice-2"
    });

    if(!file.url){
        return res.status(404).json({
            message: "File url not created."
        });
    }

    const newPost = await postModel.create({
        user: userId, caption: req.body.caption, imageUrl: file.url
    });

    res.status(201).json({
        message: "Post created succesfully",
        data: newPost
    });

}

module.exports = {
    createPost
}