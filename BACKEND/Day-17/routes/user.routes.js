
const express = require('express');
const userVerification = require('../middleware/auth.middleware');
const { followUser, unfollowUser, getAllPendingRequests, acceptRequest } = require('../controllers/user.controller');

const userRouter = express.Router();

//POST /api/users/follow/:toWhoId [protected]
userRouter.post("/follow/:toWhoId", userVerification, followUser);

//POST /api/users/unfollow/:toWhoId [PROTECTED]
userRouter.post("/unfollow/:toWhoId", userVerification, unfollowUser);

// GET /api/users/allPendingRequests
userRouter.get("/allPendingRequests", getAllPendingRequests);

// POST /api/users/accept/:followerId
userRouter.post("/accept/:followerId", userVerification, acceptRequest);

module.exports = userRouter;