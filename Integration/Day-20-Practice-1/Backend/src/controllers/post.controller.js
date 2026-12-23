require('dotenv').config();
const userModel = require("../models/user.model");
const ImageKit = require('@imagekit/nodejs');
const { toFile } = require('@imagekit/nodejs');
const postModel = require("../models/post.model");
const likeModel = require('../models/like.model');

const imageKit = new ImageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY
});

const createPost = async(req, res) =>{
    const userId = req.user.id;

    const user = await userModel.findById(userId);
    if(!user){
        return res.status(400).json({
            message: "User not found."
        });
    }

    try {
        if(!req.file){
            return res.status(400).json({
                message: "Image not found."
            });
        }

        const file = await imageKit.files.upload({
            file: await toFile(Buffer.from(req.file.buffer), req.file.originalname),
            fileName: req.file.originalname,
            folderName : 'Cohort-Day20-Practice-1'
        });

        if(!file.url) return res.status(400).json({ message: "Image url not found." });

        const newPost = await postModel.create({
            caption: req.body.caption,
            imageUrl: file.url,
            user: userId
        });

        res.status(201).json({
            message: "Post created successfully.",
            data: newPost
        });
    } catch (error) {
        console.error("Failed to create post: ",error);
    }
}

const getAllPosts = async(req, res) => {
    const allPosts = await postModel.find();

    if(allPosts.length === 0) return res.status(400).json({ message: "No posts found." });

    res.status(200).json({
        message: "Fetched posts successfully.",
        data: allPosts
    });
}

const likePost = async(req, res) => {
    const userId = req.user.id;
    const postId = req.params.postId;
    const user = await userModel.findById(userId);

    if(!user) return res.status(404).json({
        message: "User not found."
    });

    const post = await postModel.findById(postId);
    if(!post) return res.status(404).json({message: "Post not found."});

    const existingLike = await likeModel.findOne({
        user: userId,
        post: postId
    });

    if(existingLike) return res.status(200).json({
        message: "You already liked the post."
    });

    await likeModel.create({user: userId, post: postId});

    res.status(201).json({message: "You liked the post."});
}

const unLikePost = async(req, res) => {
    const postId = req.params.postId;
    const userId = req.user.id;

    const isLiked = await likeModel.findOne({
        user: userId,
        post: postId
    });

    if(!isLiked) return res.status(400).json({ message: "Post didn't exist."});

    await likeModel.findOneAndDelete({
        user: userId,
        post: postId
    });

    res.status(200).json({ message: "You unliked the post successfully. "});
}

const getFeed = async(req, res) => {
    const userId = req.user.id
    const allPosts = await Promise.all(
        (await postModel.find()
            .populate("user", "-password")
            .lean()
        ).map(async(post) => {
            const isLiked = await likeModel.findOne({
                user: userId,
                post: post._id
            });

            post.isLiked = Boolean (isLiked);
            return post;
        })
    );

    if(allPosts.length == 0) return res.status(400).json({
        message: "No posts found."
    });

    res.status(200).json({
        message: "Posts fetched successfully.",
        data: allPosts
    })
}

module.exports = {
    createPost,
    getAllPosts,
    likePost,
    getFeed,
    unLikePost
}