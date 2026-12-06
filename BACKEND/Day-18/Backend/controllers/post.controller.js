require('dotenv').config();
const ImageKit = require('@imagekit/nodejs');
const { toFile } = require('@imagekit/nodejs');
const postModel = require('../models/post.model');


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

module.exports = {
    createPost,
    getAllPosts
}