
const express = require('express');
const multer = require('multer');
const userVerification = require('../middleware/auth.middleware');
const { createPost } = require('../controllers/post.controller');
const upload = multer({storage: multer.memoryStorage()});

const postRouter = express.Router();

postRouter.post("/", upload.single('image'), userVerification, createPost);

module.exports = postRouter;