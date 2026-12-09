
const express = require('express');
const multer = require('multer');
const userVerification = require('../middleware/auth.middleware');
const { createPost, getAllPosts, likePost } = require('../controllers/post.controller');
const upload = multer({storage: multer.memoryStorage()});

const postRouter = express.Router();

// POST /api/posts
postRouter.post("/", upload.single('image'), userVerification, createPost);

// GET /api/posts
postRouter.get("/", getAllPosts);

// POST /api/posts/like/:postId
postRouter.post("/like/:postId", userVerification, likePost);


module.exports = postRouter;