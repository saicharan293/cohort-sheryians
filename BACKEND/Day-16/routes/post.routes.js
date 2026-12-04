const express = require('express');
const multer = require('multer');
const userVerification = require('../middleware/auth.middleware');
const { createPost, getAllPosts, getPostById } = require('../controllers/post.controller');
const upload = multer({ storage: multer.memoryStorage()})
const postRouter = express.Router();

// POST /api/posts/create [protected]
postRouter.post("/", upload.single('image'), userVerification, createPost);

// GET /api/posts/allposts [PROTECTED] - GET ALL POSTS OF USER
postRouter.get("/allposts", userVerification, getAllPosts);

// GET /api/posts/:postId [PROTECTED] - GET POST BY ID
postRouter.get("/:postID", userVerification, getPostById);


