
const express = require('express');
const multer = require('multer');
const userVerification = require('../middleware/auth.middleware');
const { createPost, getAllPosts } = require('../controllers/post.controller');
const upload = multer({storage: multer.memoryStorage()});

const postRouter = express.Router();

// POST /api/posts
postRouter.post("/", upload.single('image'), userVerification, createPost);

// GET /api/posts
postRouter.get("/", getAllPosts);


module.exports = postRouter;