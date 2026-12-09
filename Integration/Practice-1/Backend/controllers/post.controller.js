const ImageKit = require('@imagekit/nodejs');
const { toFile } = require('@imagekit/nodejs');
const postModel = require('../models/post.model');
const userModel = require('../models/user.model');
const likeModel = require('../models/like.model');

const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

const createPost = async(req, res) => {
    const userId = req.user.id;

    if(!req.file){
        return res.status(400).json({
            data: "Image file not found."
        });
    }

    const file = await imageKit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), req.file.originalname),
        fileName: req.file.originalname,
        folder: "cohort-sheryians-insta-clone-1"
    });

    if(!file.url){
        return res.status(500).json({
            message: "Image url not created"
        })
    }

    const newPost = await postModel.create({
        caption: req.body.caption,
        imageUrl: file.url,
        user: userId
    });

    res.status(201).json({
        message: "Post created successfully",
        data: newPost
    })
}

const getAllPosts = async(req, res) => {
    const allPosts = await postModel.find();

    if(allPosts.length == 0){
        return res.status(400).json({
            data: "No posts found."
        })
    }

    res.status(200).json({
        message: "Posts fetched sucessfully",
        data: allPosts
    })
}

const likePost = async(req, res) => {
    const { postId } = req.params;
    const userId = req.user.id;

    const user = await userModel.findById(userId);

    if(!user){
        return res.status(404).json({
            message: "User not found."
        })
    }

    const like = await likeModel.findOne({
        user: userId,
        post: postId
    });

    if(like){
        return res.status(200).json({
            message: "You already liked this post."
        })
    }

    const newLike = await likeModel.create({
        user: userId,
        post: postId
    });

    res.status(201).json({
        message : "You liked the post",
        data: newLike
    })

}

module.exports = {
    createPost,
    getAllPosts,
    likePost
}