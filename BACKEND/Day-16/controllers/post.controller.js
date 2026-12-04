require('dotenv').config();
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const postModel = require("../models/post.model");
const likeModel = require("../models/like.model");

const { default: mongoose } = require("mongoose");

const imageKit = new ImageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY
})

const createPost = async(req, res) => {
    try {
        if(!req.file){
            return res.status(404).json({
                message: "File is required"
            })
        }
        const fileUploaded = await imageKit.files.upload({
            file: await toFile(Buffer.from(req.file.buffer), 'file'),
            fileName: "test",
            folder: "cohort-sheryians-insta-clone"
        });
        
        const post = await postModel.create({
            caption: req.body.caption,
            imgUrl: fileUploaded.url,
            user: req.user.id
        });

        res.status(201).json({
            message: "Post created successfully",
            post
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to create post"
        });
    }
}

const getAllPosts = async(req, res) => {
    const userId = req.user.id;
    const allposts = await postModel.find({user: userId});

    if(allposts.length == 0){
        return res.status(404).json({
            message: "No posts found for this user"
        })
    }

    res.status(200).json({
        message: "Posts fetched successfully",
        allposts
    })
}

const getPostById = async(req, res) =>{
    const userId = req.user.id;
    const postId = req.params.postId;

    const post = await postModel.findById(postId);

    if(!post){
        return res.status(404).json({
            message: "Post not found."
        })
    };

    const isValidUser = post.user.toString() == userId;
    if(!isValidUser){
        return res.status(403).json({
            message: "Forbidden content"
        })
    }

    res.status(200).json({
        message: "Post fetched successfully",
        post
    })
}

const likePostByPostId = async(req, res) => {
    const username = req.user.username;
    console.log(username)
    const postId = req.params.postId;

    const post = await postModel.findById(postId);

    if(!post){
        return res.status(404).json({
            message: "Post not found"
        })
    }
    
    const like = await likeModel.findOne({
        post: postId,
        username: username
    });

    if(like){
        return res.status(200).json({
            message: `${username} already liked the post`
        })
    }

    const newLike = await likeModel.create({
        post: postId,
        username: username
    });

    res.status(201).json({
        message: `${username} liked the post`,
        newLike
    })
}

module.exports = {
    createPost,
    getAllPosts,
    getPostById,
    likePostByPostId
}