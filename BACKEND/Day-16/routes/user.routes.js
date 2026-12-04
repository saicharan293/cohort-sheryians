
const express = require("express");
const userVerification = require("../middleware/auth.middleware");
const { followUser, getAllUsers, unfollowUser, acceptFollowRequest, getAllPendingRequests } = require("../controllers/user.controller");

const userRouter = express.Router();

userRouter.get("/", getAllUsers);

//POST /api/users/follow/:toWhoId [PROTECTED]
userRouter.post("/follow/:toWhoId", userVerification, followUser);

//POST /api/users/unfollow/:toWhoId [PROTECTED]
userRouter.post("/unfollow/:toWhoId", userVerification, unfollowUser);

//POST /api/users/accept/:followerId [PROTECTED]
userRouter.post("/accept/:followerId", userVerification, acceptFollowRequest);

// GET /api/users/allPendingRequests
userRouter.get("/allPendingRequests", getAllPendingRequests);

module.exports = userRouter;