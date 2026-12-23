require('dotenv').config()
const userModel = require("../models/user.model");
const ImageKit = require('@imagekit/nodejs');
const postModel = require('../models/post.model');
const { toFile } = require('@imagekit/nodejs');
const likeModel = require('../models/like.model');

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

const getFeed = async(req, res) => {
    const user = req.user;
    const allPosts = await Promise.all((await postModel.find().sort({ _id: -1}).populate("user").lean())
        .map(async(post) => {
            const isLiked = await likeModel.findOne({
                user: user.id,
                post: post._id
            })
            post.isLiked = Boolean (isLiked);
            return post;
        }));

    if(allPosts.length == 0){
        return res.status(404).json({
            message : "No posts found."
        })
    }

    res.status(200).json({
        message: "Fetched all posts.",
        data: allPosts
    })
}

const getAllPosts = async(req, res) => {
    const allPosts = await postModel.find();
    if(allPosts.length == 0){
        return res.status(404).json({
            message : "No posts found."
        })
    }

    res.status(200).json({
        message: "Fetched all posts.",
        data: allPosts
    })
}

const likePost = async(req, res) => {
    const userId = req.user.id;
    const user = await userModel.findById(userId);
    if(!user){
        return res.status(404).json({
            message: "User not found"
        });
    }


    const postId = req.params.postId;
    const like = await likeModel.findOne({
        user: userId,
        post: postId
    });

    if(like){
        return res.status(200).json({
            message: "You already liked this post."
        });
    }

    const newLike = await likeModel.create({
        user: userId,
        post: postId
    });

    res.status(201).json({
        message: "You liked the post",
        data: newLike
    });
}

const unlikePost = async(req, res) => {
    const postId = req.params.postId;
    const userId = req.user.id;

    const isLiked = await likeModel.findOne({
        post: postId,
        user: userId
    });

    if(!isLiked) return res.status(400).json({
        message: "Post didn't exist."
    });

    await likeModel.findOneAndDelete({
        _id: isLiked._id
    });

    res.status(200).json({ message: "Like removed successfully."})
}

module.exports = {
    createPost,
    getAllPosts,
    getFeed,
    likePost,
    unlikePost
}