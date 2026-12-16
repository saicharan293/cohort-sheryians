const express = require('express');
const userVerification = require('../middleware/auth.middleware');
const multer = require('multer');
const { createPost } = require('../controllers/post.controller');
const upload = multer({storage: multer.memoryStorage()});

const postRouter = express.Router();

// POST /api/posts
postRouter.post("/", upload.single('image'), userVerification, createPost);

module.exports = postRouter;