const express = require('express');
const { getAllUsers, followUser, unfollowUser, getOthers, getFollowing } = require('../controllers/user.controller');
const userVerification = require('../middleware/auth.middleware');

const userRouter = express.Router();

// GET /api/users
userRouter.get("/", getAllUsers);

// POST /api/users/follow/:toWhoId
userRouter.post("/follow/:toWhoId", userVerification, followUser);

// POST /api/users/unfollow/:toWhoId
userRouter.post("/unfollow/:toWhoId", userVerification, unfollowUser);

// GET /api/user/getOthers
userRouter.get("/getOthers", userVerification, getOthers);

// GET /api/user/following
userRouter.get("/following", userVerification, getFollowing);

module.exports = userRouter;