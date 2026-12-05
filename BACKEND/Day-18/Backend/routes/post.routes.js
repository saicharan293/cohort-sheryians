const express = require('express');
const postRouter = express.Router();

const multer = require('multer');
const userVerification = require('../middleware/auth.middleware');
const { createPost } = require('../controllers/post.controller');
const upload = multer({ storage: multer.memoryStorage()})

// POST /api/posts/create
postRouter.post("/create", upload.single('image'), userVerification, createPost);;

module.exports = postRouter;