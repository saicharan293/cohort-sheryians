require('dotenv').config();
const ImageKit = require('@imagekit/nodejs');
const { toFile } = require('@imagekit/nodejs');
const postModel = require('../models/post.model');
const likeModel = require('../models/like.model');


const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})


const createPost = async(req, res) => {
    const userId = req.user.id;

    try {
        if(!req.file){
            return res.status(404).json({
                message : "Image not uploaded"
            })
        }

        const file = await imageKit.files.upload({
            file: await toFile(Buffer.from(req.file.buffer), 'file'),
            fileName : 'test',
            folder: "cohort-sheryians-insta-clone"
        });

        const post = await postModel.create({
            caption: req.body.caption,
            imageUrl: file.url,
            user: userId
        })

        res.status(201).json({
            message: "Post created successfully"
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to create post"
        })
    }
}

const getAllPosts = async(req, res) => {
    const allPosts = await postModel.find();

    res.status(200).json({
        message : "Fetched all posts successfully",
        allPosts: allPosts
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

    const likedPost = await likeModel.findOne({
       user: userId,
       post: postId 
    });

    if(likedPost){
        return res.status(400).json({
            message: "You already liked the post"
        });
    }

    const likePost = await likeModel.create({
        user: userId,
        post: postId
    });

    res.status(201).json({
        message: "You liked the post",
        likePost
    })
}

module.exports = {
    createPost,
    likePost,
    getAllPosts
}