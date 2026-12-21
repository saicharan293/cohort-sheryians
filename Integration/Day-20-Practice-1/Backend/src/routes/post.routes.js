const express = require('express');
const userVerification = require('../middleware/auth.middleware');
const { createPost } = require('../controllers/post.controller');

const postRouter = express.Router();

// POST /api/posts/create
postRouter.post("/create", userVerification, createPost);

module.exports = postRouter;