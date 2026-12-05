require('dotenv').config();
const postModel = require("../models/post.model");
const ImageKit = require('@imagekit/nodejs');
const { toFile } = require("@imagekit/nodejs");
const likeModel = require('../models/like.model');

const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

const createPost = async(req, res) => {
    const userId = req.user.id;

    try {
        if(!req.file){
            return res.status(404).json({
                message: "File not found. Please upload image."
            })
        }

        const file = await imageKit.files.upload({
            file: await toFile(Buffer.from(req.file.buffer), 'file'),
            fileName: "test",
            folder: "cohort-sheryians-insta-clone"
        });

        const post = await postModel.create({
            caption: req.body.caption,
            imageUrl: file.url,
            user: userId
        });

        res.status(201).json({
            message : "Post created successfully",
            post: post
        })
    } catch (error) {
        console.error(error);
    }
}


const getAllPosts = async(req, res) => {
    const allPosts = await postModel.find();

    res.status(200).json({
        message : "Fetched posts successfully.",
        allposts: allPosts
    })
}

const likePost = async(req, res) => {
    const userId = req.user.id;
    const { postId } = req.params;

    const post = await postModel.findById(postId);

    if(!post){
        return res.status(404).json({
            message: "Post not found"
        });
    }

    const like = await likeModel.findOne({
        user: userId,
        post: postId
    });

    if(like){
        return res.status(200).json({
            message: "You already like the post"
        })
    }

    res.status(201).json({
        message: "You liked the post"
    });
}

module.exports = {
    createPost,
    likePost,
    getAllPosts
}