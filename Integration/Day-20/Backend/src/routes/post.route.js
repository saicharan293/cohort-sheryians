const express = require('express');
const userVerification = require('../middleware/auth.middleware');
const multer = require('multer');
const { createPost, getAllPosts, likePost, getFeed, unlikePost } = require('../controllers/post.controller');
const upload = multer({storage: multer.memoryStorage()});

const postRouter = express.Router();

// POST /api/posts
postRouter.post("/", upload.single('image'), userVerification, createPost);

// GET /api/posts
postRouter.get("/", getAllPosts);

// POST /api/posts/like/:postId
postRouter.post("/like/:postId", userVerification, likePost);

// POST /api/posts/unlike/:postId
postRouter.post("/unlike/:postId", userVerification, unlikePost);


/**
 * @route GET /api/posts/feed
 * @description get all the posts created in the DB
 * @access private
 */
postRouter.get("/feed", userVerification, getFeed);

module.exports = postRouter;