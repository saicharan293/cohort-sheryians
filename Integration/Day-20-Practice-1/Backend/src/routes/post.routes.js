const express = require('express');
const userVerification = require('../middleware/auth.middleware');
const { createPost, getAllPosts, likePost, getFeed, unLikePost } = require('../controllers/post.controller');
const multer = require('multer');
const upload = multer({storage: multer.memoryStorage()})

const postRouter = express.Router();

// POST /api/posts/
postRouter.post("/",upload.single('image'), userVerification, createPost);

// GET /api/posts
postRouter.get("/", getAllPosts);

// POST /api/posts/like/:postId
postRouter.post("/like/:postId", userVerification, likePost);

// POST /api/posts/unlike/:postId
postRouter.post("/unlike/:postId", userVerification, unLikePost);

// GET /api/posts/feed/
postRouter.get("/feed", userVerification, getFeed);

module.exports = postRouter;