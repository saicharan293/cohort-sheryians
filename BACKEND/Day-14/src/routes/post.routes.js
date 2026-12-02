const express = require('express');
const postController = require('../controllers/post.controller');
const multer = require('multer');
const identifyUser = require('../middleware/auth.middleware');
const upload = multer({ storage: multer.memoryStorage() });

const postRouter = express.Router();

// POST /api/posts [protected]
// req.body = { caption, img-file }

postRouter.post("/", upload.single("image"), identifyUser, postController.createPostController);

// GET /api/posts [protected]
postRouter.get("/", identifyUser, postController.getPostController);

// GET /api/posts/details/:postId
// return details about specific post with the id 
// and check whether the post belongs to the user that is requesting
postRouter.get("/details/:postId", identifyUser, postController.getPostById);


module.exports = postRouter;