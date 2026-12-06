const express = require('express');
const postRouter = express.Router();

const userVerification = require('../middleware/auth.middleware');
const { createPost, getAllPosts } = require('../controllers/post.controller');

const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage()})

// POST /api/posts
postRouter.post("/", upload.single('image'), userVerification, createPost);

// GET /api/posts
postRouter.get("/", getAllPosts)

module.exports = postRouter;