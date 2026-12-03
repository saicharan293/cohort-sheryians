const express = require('express');
const userController = require('../controllers/user.controller');
const userValidationCheck = require('../middleware/auth.middleware');

const userRouter = express.Router();

//POST /api/user/follow/:followingUsername
userRouter.post("/follow/:followingUsername", userValidationCheck, userController.followUser);

//POST /api/user/unfollow/:followingUsername
userRouter.post("/unfollow/:followingUsername", userValidationCheck, userController.unfollowUser);

//POST /api/user/accept/:followingUsername
userRouter.post("/accept/:followingUsername", userValidationCheck, userController.acceptFollowRequest);

//GET /api/user/allPendingRequests
userRouter.get("/allPendingRequests", userValidationCheck, userController.allPendingRequests);

module.exports = userRouter;