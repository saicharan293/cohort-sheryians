const express = require('express');
const { registerUser, loginUser } = require('../controllers/auth.controller');
const userVerification = require('../middleware/auth.middleware');
const { getAllFollowersOfTheUser } = require('../controllers/user.controller');

const authRouter = express.Router();

// POST /api/auth/register
authRouter.post('/register', registerUser);

// POST /api/auth/login
authRouter.post('/login', loginUser);


// GET /api/auth/allfollowers
authRouter.get("/allfollowers", userVerification, getAllFollowersOfTheUser);

module.exports = authRouter;