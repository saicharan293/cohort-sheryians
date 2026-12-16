
const express = require('express');
const userVerification = require('../middleware/auth.middleware');
const { followUser, getAllUsers, unfollowUser, acceptRequest, getAllPendingRequests } = require('../controllers/user.controller');

const userRouter = express.Router();

// POST /api/users/follow/:toWhoId
userRouter.post("/follow/:toWhoId", userVerification, followUser);

// POST /api/users/unfollow/:toWhoId
userRouter.post("/unfollow/:toWhoId", userVerification, unfollowUser);

// POST /api/users/accept/:followerId
userRouter.post("/accept/:followerId", userVerification, acceptRequest);

// GET /api/users/allPendingRequests
userRouter.get("/allPendingRequests", getAllPendingRequests);

// GET /api/users
userRouter.get("/", getAllUsers);

module.exports = userRouter;