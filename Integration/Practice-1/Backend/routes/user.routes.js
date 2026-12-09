
const express = require('express');
const userVerification = require('../middleware/auth.middleware');
const { followUser, getAllUsers } = require('../controllers/user.controller');

const userRouter = express.Router();

// POST /api/users/follow/:toWhoId
userRouter.post("/follow/:toWhoId", userVerification, followUser);

// GET /api/users
userRouter.get("/", getAllUsers);

module.exports = userRouter;