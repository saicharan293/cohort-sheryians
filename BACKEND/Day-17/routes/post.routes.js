const express = require('express');
const userVerification = require('../middleware/auth.middleware');
const { createPost, getAllPosts } = require('../controllers/post.controller');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage()})

const postRouter = express.Router();

//POST /api/posts/ [PROTECTED]
postRouter.post("/", upload.single('image'), userVerification, createPost)

//GET /api/posts/ 
postRouter.get("/", getAllPosts);

module.exports = postRouter;