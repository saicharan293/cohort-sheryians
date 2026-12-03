const express = require('express');
const userController = require('../controllers/user.controller');
const userValidationCheck = require('../middleware/auth.middleware');

const userRouter = express.Router();

//POST /api/user/follow/:followingUsername
userRouter.post("/follow/:followingUsername", userValidationCheck, userController.followUser);

//POST /api/user/unfollow/:followingUsername
userRouter.post("/unfollow/:followingUsername", userValidationCheck, userController.unfollowUser);

module.exports = userRouter;