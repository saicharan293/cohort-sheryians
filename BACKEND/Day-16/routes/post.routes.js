const express = require('express');
const multer = require('multer');
const userVerification = require('../middleware/auth.middleware');
const { getAllPosts, getPostById, createPost, likePostByPostId } = require('../controllers/post.controller');
const upload = multer({ storage: multer.memoryStorage()})
const postRouter = express.Router();

// POST /api/posts/create [protected]
postRouter.post("/", upload.single('image'), userVerification, createPost);

// GET /api/posts/allposts [PROTECTED] - GET ALL POSTS OF USER
postRouter.get("/", userVerification, getAllPosts);

// GET /api/posts/details/:postId [PROTECTED] - GET POST BY ID
postRouter.get("/details/:postId", userVerification, getPostById);

// POST /api/posts/like/:postId [PROTECTED]
postRouter.post("/like/:postId", userVerification, likePostByPostId);

module.exports = postRouter;
