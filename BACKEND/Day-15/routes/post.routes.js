const express = require('express');
const { createPost, getAllPosts, getPostById, likePost } = require('../controllers/post.controller');
const userValidationCheck = require('../middleware/auth.middleware');
const multer = require('multer');
const upload = multer({storage : multer.memoryStorage()});

const postRouter = express.Router();

//POST /api/posts/create [protected]
postRouter.post("/", upload.single("image"), userValidationCheck, createPost);

//GET /api/posts/ [protected] - ALL POSTS
postRouter.get("/", userValidationCheck, getAllPosts);

//GET /api/posts/details/:postId [protected] - GET POST BY ID
postRouter.get("/details/:postId", userValidationCheck, getPostById);

//POST /api/posts/like/:postId [PROTECTED] - Like the post BY ID
postRouter.post("/like/:postId", userValidationCheck, likePost);

module.exports = postRouter;