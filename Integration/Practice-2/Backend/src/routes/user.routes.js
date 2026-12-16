
const express = require('express');
const userVerification = require('../middleware/auth.middleware');
const { followUser, getAllUsers, unfollowUser } = require('../controllers/user.controller');

const userRouter = express.Router();

// POST /api/users/follow/:toWhoId
userRouter.post("/follow/:toWhoId", userVerification, followUser);

// POST /api/users/unfollow/:toWhoId
userRouter.post("/unfollow/:toWhoId", userVerification, unfollowUser);

// GET /api/users
userRouter.get("/", getAllUsers);

module.exports = userRouter;