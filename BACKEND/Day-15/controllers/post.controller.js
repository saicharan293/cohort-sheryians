require('dotenv').config();
const postModel = require('../models/post.model');
const likeModel = require("../models/like.model");
const Imagekit = require('@imagekit/nodejs');
const { toFile } = require('@imagekit/nodejs');
const { default: mongoose } = require('mongoose');

const imageKit = new Imagekit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY
});


const createPost = async(req, res) =>{
    try{
        if(!req.file){
            return res.status(400).json({
                message : "Image file is required"
            });
        }

        const file = await imageKit.files.upload({
            file: await toFile(Buffer.from(req.file.buffer)),
            fileName : "test",
            folder: 'cohort-sheryians-insta-clone'
        });

        const post = await postModel.create({
            caption: req.body.caption,
            imgUrl: file.url,
            user: req.user.id
        })

        res.status(201).json({
            message : 'post created successfully',
            post
        })
    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            message : "Failed to create a post"
        })
    }
}

const getAllPosts = async(req, res) => {

    const posts = await postModel.find({user: req.user.id});
    if(posts.length == 0) {
        return res.status(404).json({
          message : "No posts found for this user"  
        });
    }

    res.status(200).json({
        message : "Posts fetched successfully",
        posts
    });
}

const getPostById = async(req, res) =>{
    const { postId } = req.params;

    if(!mongoose.Types.ObjectId.isValid(postId)){
        return res.status(400).json({
            message : "Invalid post Id format."
        });
    }

    try {
        const post = await postModel.findById(postId);

        if(!post){
            return res.status(404).json({
                message : "Post not found"
            })
        }

        const isValidUser = post.user.toString() == req.user.id;
        if(!isValidUser){
            return res.status(403).json({
                message : "Forbidden content."
            })
        }

        res.status(200).json({
            message : "Post fetched successfully",
            post
        })
    } catch (error) {
        console.error("Error fetching post by Id: ", error);
        res.statu(500).json({
            message : 'Internal server error while fetching post'
        })
    }
} 

const likePost = async(req, res) =>{
    const postId = req.params.postId;

    const postExists = await postModel.findById(postId);

    if(!postExists){
        return res.status(404).json({
            message : "Post does not exists"
        });
    }

    const username = req.user.username;

    const alreadyLikedPost = await likeModel.findOne({
        $or:[
            { post: postId },
            { username: username }
        ]
    });

    if(alreadyLikedPost){
        return res.status(200).json({
            message: `Post already liked by the user ${username}`
        })
    }

    const like = await likeModel.create({
        post: postId,
        username: username
    });

    res.status(201).json({
        message : "Post liked successfully",
        like
    });
}

module.exports = {
    createPost,
    getAllPosts,
    getPostById,
    likePost
}