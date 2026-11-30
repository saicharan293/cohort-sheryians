require('dotenv').config();
const postModel = require('../models/post.model');
const Imagekit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const imageKit = new Imagekit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
});

const createPostController = async(req, res) => {
    console.log(req.body, req.file);

    const file = await imageKit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), 'file'),
        fileName: "test"
    });

    console.log(file);

    res.status(201).json({
        message:"file created",
        file
    })
}

module.exports = {
    createPostController
}