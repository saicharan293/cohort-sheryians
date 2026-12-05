
const express = require('express');
const userVerification = require('../middleware/auth.middleware');
const { followUser, unfollowUser } = require('../controllers/user.controller');
const { model } = require('mongoose');

const userRouter = express.Router();

//POST /api/users/follow/:toWhoId [protected]
userRouter.post("/follow/:toWhoId", userVerification, followUser);

//POST /api/users/unfollow/:toWhoId [PROTECTED]
userRouter.post("/unfollow/:toWhoId", userVerification, unfollowUser);

module.exports = userRouter;