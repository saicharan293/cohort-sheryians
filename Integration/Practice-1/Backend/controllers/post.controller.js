const ImageKit = require('@imagekit/nodejs');
const { toFile } = require('@imagekit/nodejs');
const postModel = require('../models/post.model');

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

module.exports = {
    createPost
}