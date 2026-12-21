const userModel = require("../models/user.model");
const ImageKit = require('@imagekit/nodejs');
const { toFile } = require('@imagekit/nodejs');
const postModel = require("../models/post.model");

const imageKit = new ImageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY
});

const createPost = async(req, res) =>{
    const userId = req.user.id;

    const user = await userModel.find(userId);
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
            file: await toFile(Buffer.from(req.file.Buffer), req.file.originalname),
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

module.exports = {
    createPost
}