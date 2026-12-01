require('dotenv').config();
const postModel = require('../models/post.model');
const Imagekit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require('jsonwebtoken');
const mongoose = require("mongoose");

const imageKit = new Imagekit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
});

const createPostController = async(req, res) => {

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Token not provided, unauthorized access"
        })
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return res.status(401).json({
            message: "User not authorized."
        })
    }

    try {
        if(!req.file){
            return res.status(400).json({
                message: "Image is required"
            });
        }

        const file = await imageKit.files.upload({
            file: await toFile(Buffer.from(req.file.buffer), 'file'),
            fileName: "test",
            folder: 'cohort-sheryians-insta-clone'
        });
    
        const post = await postModel.create({
            caption: req.body.caption,
            imgUrl: file.url,
            user:decoded.id
        })

        // console.log(file);
    
        res.status(201).json({
            message:"post created successfully",
            post
        })

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "failed to create a post"
        })
        
    }


}

// Fetches all posts created by the authenticated user.
// Verifies the JWT token and retrieves posts using the user's ID.
const getPostController = async(req, res) =>{
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message : "Token not provided, unauthorized access"
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        console.error(error);
        return res.status(401).json({
            message: "User not authorized, Please Login again"
        })
    }

    const posts = await postModel.find({user : decoded.id});
    if(posts.length == 0){
        return res.status(404).json({
            message : "No posts found for this user"
        });
    }

    res.status(200).json({
        message : "Posts fetched successfully",
        posts
    })
}

/**
 * Fetches a single post by its ID after verifying user authentication and ownership.
 *
 * @route   GET /api/posts/:postId
 * @access  Private (Requires valid JWT cookie)
 * @param   {import('express').Request} req - Express request object containing `cookies.token` and `params.postId`.
 * @param   {import('express').Response} res - Express response object.
 * @returns {Promise<import('express').Response>} JSON response with the post data or an error status (401, 403, 404).
 */
const getPostById = async (req, res) => {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message: "Token not Provided, Unauthorized access"
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        console.error(error);
        return res.status(401).json({
            message : "User not authorized, Try logging again."
        });
    }

    const { postId } = req.params;

    // VALIDATE MONGODB OBJECTID FORMAT BEFORE QUERYING
    if(!mongoose.Types.ObjectId.isValid(postId)){
        return res.status(400).json({
            message : "Invalid post Id format."
        });
    }

    try {
        const post = await postModel.findById(postId);
    
        if(!post){
            return res.status(404).json({
                message: "Post not found."
            });
        }
    
        const isValidUser = post.user.toString() == decoded.id;
        if(!isValidUser){
            return res.status(403).json({
                message : "Forbidden Content."
            });
        }
    
        return res.status(200).json({
            message : "Post fetched successfully.",
            post
        })
    } catch (error) {
        console.error("Error fetching post by ID : ", error);
        return res.status(500).json({
            message : "Internal server error while fetching post."
        })
    }
}

module.exports = {
    createPostController,
    getPostController,
    getPostById
}